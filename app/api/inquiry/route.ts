import { NextResponse } from "next/server";
import { getWhatsAppInquiryLink } from "@/lib/whatsapp";
import type { Locale } from "@/lib/i18n";

/**
 * Static-SSR inquiry endpoint (audit P4-07).
 *
 * The site's only lead-capture form was JS-gated (`MultiStepBookingForm`
 * renders no server-side `<input>` and submits via `window.open`). This route
 * turns a plain, JS-free HTML `<form method="post" action="/api/inquiry">`
 * into the same conversion path: it composes the locale-aware WhatsApp
 * message from the submitted fields and 302-redirects to `wa.me`.
 *
 * Why a redirect instead of storing leads: the business is WhatsApp-first
 * (like every direct competitor audited in Part 4), there are no mail/CRM
 * credentials in this project, and a redirect needs zero backend state —
 * the visitor lands in a live chat with their request pre-filled.
 *
 * Defences (mirroring the error-log route): hard field length caps, trim,
 * strict locale allowlist, and no reflection of raw input anywhere except
 * the WhatsApp message body itself.
 */
export const dynamic = "force-dynamic";

const MAX_NAME = 120;
const MAX_MESSAGE = 1200;
const MAX_SERVICE = 200;
const MAX_AREA = 200;
const MAX_BODY_BYTES = 32 * 1024;

type BoundedBodyResult =
  | { ok: true; bytes: ArrayBuffer }
  | { ok: false; status: 400 | 413 };

/** Count and retain no more than MAX_BODY_BYTES before parsing form fields. */
async function readBoundedBody(request: Request): Promise<BoundedBodyResult> {
  const contentLength = request.headers.get("content-length");
  if (contentLength && /^\d+$/.test(contentLength) && Number(contentLength) > MAX_BODY_BYTES) {
    try {
      await request.body?.cancel();
    } catch {
      // Cancellation is best effort; still return the controlled size error.
    }
    return { ok: false, status: 413 };
  }

  const body = request.body;
  if (!body) return { ok: true, bytes: new ArrayBuffer(0) };

  let reader: ReadableStreamDefaultReader<Uint8Array>;
  try {
    reader = body.getReader();
  } catch {
    return { ok: false, status: 400 };
  }

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      let result: ReadableStreamReadResult<Uint8Array>;
      try {
        result = await reader.read();
      } catch {
        try {
          await reader.cancel();
        } catch {
          // Ignore cancellation errors after a read failure.
        }
        return { ok: false, status: 400 };
      }
      if (result.done) break;

      const chunk = result.value;
      if (!(chunk instanceof Uint8Array)) {
        try {
          await reader.cancel();
        } catch {
          // Ignore cancellation errors for malformed stream chunks.
        }
        return { ok: false, status: 400 };
      }
      if (totalBytes + chunk.byteLength > MAX_BODY_BYTES) {
        try {
          await reader.cancel();
        } catch {
          // Cancellation is best effort; do not retain the oversized chunk.
        }
        return { ok: false, status: 413 };
      }

      chunks.push(chunk);
      totalBytes += chunk.byteLength;
    }
  } finally {
    try {
      reader.releaseLock();
    } catch {
      // Cleanup must not mask the controlled response.
    }
  }

  const bytes = new ArrayBuffer(totalBytes);
  const view = new Uint8Array(bytes);
  let offset = 0;
  for (const chunk of chunks) {
    view.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { ok: true, bytes };
}

function clean(value: string | null, max: number, multiline = false): string {
  if (value === null) return "";
  const withoutControls = Array.from(value).filter((character) => {
    const code = character.codePointAt(0) ?? 0;
    return !(code <= 0x08 || code === 0x0b || code === 0x0c || (code >= 0x0e && code <= 0x1f) || (code >= 0x7f && code <= 0x9f));
  }).join("");
  const normalized = multiline
    ? withoutControls
    : withoutControls.replaceAll("\r", " ").replaceAll("\n", " ").replaceAll("\t", " ");
  // Count Unicode code points so truncation never leaves a lone surrogate that
  // could make encodeURIComponent throw while building the WhatsApp URL.
  return Array.from(normalized.trim()).slice(0, max).join("");
}

function readUniqueTextField(form: FormData, name: string): string | null | undefined {
  const values = form.getAll(name);
  if (values.length === 0) return null;
  if (values.length !== 1 || typeof values[0] !== "string") return undefined;
  return values[0];
}

function privateError(status: 400 | 413 | 415, message: string) {
  return NextResponse.json(
    { error: message },
    {
      status,
      headers: {
        "Cache-Control": "private, no-store",
        "Referrer-Policy": "no-referrer"
      }
    }
  );
}

function toLocale(value: string): Locale {
  return value === "ms" || value === "zh" ? value : "en";
}

function buildRedirect(params: {
  lang: string | null;
  service: string | null;
  area: string | null;
  name: string | null;
  message: string | null;
}): NextResponse {
  const wa = getWhatsAppInquiryLink({
    lang: toLocale(clean(params.lang, 8)),
    service: clean(params.service, MAX_SERVICE),
    area: clean(params.area, MAX_AREA),
    name: clean(params.name, MAX_NAME),
    message: clean(params.message, MAX_MESSAGE, true)
  });
  // 302 so the browser leaves the API URL and lands on WhatsApp; the form
  // action never becomes a bookmarkable destination. Do not cache or forward
  // a referrer from this form-handling endpoint.
  const response = NextResponse.redirect(wa, 302);
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}

export async function GET() {
  return NextResponse.json(
    { error: "Method not allowed" },
    {
      status: 405,
      headers: {
        Allow: "POST",
        "Cache-Control": "private, no-store",
        "Referrer-Policy": "no-referrer"
      }
    }
  );
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const mediaType = contentType.split(";", 1)[0].trim().toLowerCase();
  if (mediaType !== "application/x-www-form-urlencoded" && mediaType !== "multipart/form-data") {
    return privateError(415, "Unsupported form encoding");
  }

  const bodyResult = await readBoundedBody(request);
  if (!bodyResult.ok) {
    return privateError(bodyResult.status, bodyResult.status === 413 ? "Request body too large" : "Invalid request body");
  }

  let form: FormData;
  try {
    // The original request stream is already consumed and bounded. Reparse the
    // retained bytes with only the relevant media-type header; never tee or
    // buffer an unbounded clone of the incoming stream.
    const boundedRequest = new Request(request.url, {
      method: "POST",
      headers: { "content-type": contentType },
      body: bodyResult.bytes
    });
    form = await boundedRequest.formData();
  } catch {
    return privateError(400, "Invalid form submission");
  }

  const allowedFields = new Set(["lang", "name", "area", "service", "message"]);
  if ([...form.keys()].some((key) => !allowedFields.has(key))) {
    return privateError(400, "Invalid form submission");
  }

  const lang = readUniqueTextField(form, "lang");
  const name = readUniqueTextField(form, "name");
  const area = readUniqueTextField(form, "area");
  const service = readUniqueTextField(form, "service");
  const message = readUniqueTextField(form, "message");
  if (lang === undefined || name === undefined || area === undefined || service === undefined || message === undefined) {
    return privateError(400, "Invalid form submission");
  }
  if (!area?.trim() || !service?.trim()) {
    return privateError(400, "Please select a service and area");
  }

  return buildRedirect({ lang, name, area, service, message });
}
