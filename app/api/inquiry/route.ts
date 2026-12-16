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

/**
 * Reject oversized submissions before `formData()` parses/allocates the fields.
 * Check Content-Length when present, then count the cloned stream as a guard
 * against missing or misleading length headers. The existing Request body is
 * left unread until the bounded check passes so the existing parser/validation
 * path is retained.
 */
async function exceedsBodyLimit(request: Request): Promise<boolean> {
  const contentLength = request.headers.get("content-length");
  if (contentLength && /^\d+$/.test(contentLength) && Number(contentLength) > MAX_BODY_BYTES) {
    return true;
  }

  const body = request.clone().body;
  if (!body) return false;

  const reader = body.getReader();
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return false;
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        void reader.cancel().catch(() => undefined);
        return true;
      }
    }
  } finally {
    reader.releaseLock();
  }
}

function clean(value: FormDataEntryValue | string | null, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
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
    message: clean(params.message, MAX_MESSAGE)
  });
  // 302 so the browser leaves the API URL and lands on WhatsApp; the form
  // action never becomes a bookmarkable destination.
  const response = NextResponse.redirect(wa, 302);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export async function GET() {
  return NextResponse.json(
    { error: "Method not allowed" },
    { status: 405, headers: { Allow: "POST" } }
  );
}

export async function POST(request: Request) {
  if (await exceedsBodyLimit(request)) {
    return NextResponse.json({ error: "Request body too large" }, { status: 413 });
  }

  const form = await request.formData();
  return buildRedirect({
    lang: form.get("lang")?.toString() ?? null,
    service: form.get("service")?.toString() ?? null,
    area: form.get("area")?.toString() ?? null,
    name: form.get("name")?.toString() ?? null,
    message: form.get("message")?.toString() ?? null
  });
}
