import { NextResponse } from "next/server";

/**
 * Client error beacon.
 *
 * Only a small, validated diagnostic record is written to function logs. The
 * browser may continue sending legacy `message`, `stack`, and `pathname`
 * properties during rollout, but those properties are deliberately ignored.
 */
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 2 * 1024;
const MAX_EVENTS_PER_WINDOW = 20;
const MAX_TRACKED_IPS = 5_000;
const WINDOW_MS = 60_000;

const ALLOWED_SOURCES = new Set([
  "window.onerror",
  "unhandledrejection",
  "global-error-boundary",
  "error-boundary"
]);

const ALLOWED_ERROR_NAMES = new Set([
  "Error",
  "TypeError",
  "RangeError",
  "ReferenceError",
  "SyntaxError",
  "URIError",
  "EvalError",
  "AggregateError",
  "OtherError",
  "NonErrorRejection"
]);

const ALLOWED_ROUTES = new Set([
  "home",
  "services",
  "blog",
  "pricing",
  "areas",
  "tools",
  "localized",
  "other"
]);

// Kept as a compatibility shim while older cached pages still send these
// properties. Their values are never read, validated, reflected, or logged.
const LEGACY_IGNORED_FIELDS = new Set(["message", "stack", "pathname"]);
const ACCEPTED_FIELDS = new Set([
  "source",
  "errorName",
  "digest",
  "route",
  ...LEGACY_IGNORED_FIELDS
]);

// Best-effort, process-local throttling only. Vercel may run multiple function
// instances/regions, so this Map is neither shared nor a reliable global rate
// limiter. Its size is capped to prevent memory growth from spoofed/high-cardinality
// traffic; at capacity, new-IP diagnostics are dropped rather than growing it.
const hitsByIp = new Map<string, { count: number; windowStart: number }>();
let nextIpCleanupAt = 0;

function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const candidate = forwarded
    ? forwarded.split(",", 1)[0].trim()
    : (req.headers.get("x-real-ip") ?? "unknown").trim();
  // Bound key length as well as entry count; forwarded headers are input, not
  // a trusted server-side identity primitive.
  return candidate.slice(0, 64) || "unknown";
}

function throttled(ip: string): boolean {
  const now = Date.now();
  if (now >= nextIpCleanupAt) {
    for (const [trackedIp, record] of hitsByIp) {
      if (now - record.windowStart > WINDOW_MS) hitsByIp.delete(trackedIp);
    }
    nextIpCleanupAt = now + WINDOW_MS;
  }

  const record = hitsByIp.get(ip);
  if (!record || now - record.windowStart > WINDOW_MS) {
    if (!record && hitsByIp.size >= MAX_TRACKED_IPS) return true;
    hitsByIp.set(ip, { count: 1, windowStart: now });
    return false;
  }
  record.count += 1;
  return record.count > MAX_EVENTS_PER_WINDOW;
}

type BoundedBodyResult =
  | { ok: true; bytes: Uint8Array }
  | { ok: false; status: 400 | 413 };

/**
 * Read at most MAX_BODY_BYTES into application memory. Content-Length is used
 * only as an optional early rejection; the streamed Uint8Array byte count is
 * authoritative when the header is absent, understated, or malformed.
 */
async function readBoundedBody(request: Request): Promise<BoundedBodyResult> {
  const contentLength = request.headers.get("content-length");
  if (contentLength && /^\d+$/.test(contentLength) && Number(contentLength) > MAX_BODY_BYTES) {
    try {
      await request.body?.cancel();
    } catch {
      // Cancellation is best effort; the response remains a controlled 413.
    }
    return { ok: false, status: 413 };
  }

  const body = request.body;
  if (!body) return { ok: true, bytes: new Uint8Array(0) };

  let reader: ReadableStreamDefaultReader<Uint8Array>;
  try {
    reader = body.getReader();
  } catch {
    return { ok: false, status: 400 };
  }

  const bounded = new Uint8Array(MAX_BODY_BYTES);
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
          // Ignore cancellation errors after a stream read failure.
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
          // Cancellation is best effort; never retain the oversized chunk.
        }
        return { ok: false, status: 413 };
      }

      bounded.set(chunk, totalBytes);
      totalBytes += chunk.byteLength;
    }

    return { ok: true, bytes: bounded.slice(0, totalBytes) };
  } finally {
    try {
      reader.releaseLock();
    } catch {
      // Do not replace the intended 400/413 result with a lock cleanup error.
    }
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  return Object.getPrototypeOf(value) === Object.prototype;
}

function isAllowedString(value: unknown, allowed: Set<string>): value is string {
  return typeof value === "string" && allowed.has(value);
}

function isSafeDigest(value: string): boolean {
  // Digests are opaque identifiers, not arbitrary text. Hex only prevents a
  // caller from using this field as a covert free-form logging channel.
  return /^[a-f\d]{1,64}$/i.test(value);
}

function badRequest() {
  return NextResponse.json({ ok: false }, { status: 400 });
}

export async function POST(req: Request) {
  const bodyResult = await readBoundedBody(req);
  if (!bodyResult.ok) {
    return NextResponse.json(
      { ok: false },
      { status: bodyResult.status }
    );
  }

  const ip = clientIp(req);
  if (throttled(ip)) {
    return NextResponse.json({ ok: true, throttled: true }, { status: 202 });
  }

  let raw: string;
  try {
    raw = new TextDecoder("utf-8", { fatal: true }).decode(bodyResult.bytes);
  } catch {
    return badRequest();
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw) as unknown;
  } catch {
    return badRequest();
  }

  if (!isPlainObject(parsed)) return badRequest();

  const keys = Object.keys(parsed);
  if (keys.some((key) => !ACCEPTED_FIELDS.has(key))) return badRequest();

  if (!isAllowedString(parsed.source, ALLOWED_SOURCES)) return badRequest();
  if (parsed.errorName !== undefined && !isAllowedString(parsed.errorName, ALLOWED_ERROR_NAMES)) {
    return badRequest();
  }
  if (parsed.route !== undefined && !isAllowedString(parsed.route, ALLOWED_ROUTES)) {
    return badRequest();
  }
  if (parsed.digest !== undefined && typeof parsed.digest !== "string") {
    return badRequest();
  }
  if (parsed.pathname !== undefined && typeof parsed.pathname !== "string") {
    return badRequest();
  }

  // Only include the digest if it has the expected opaque hexadecimal form.
  // Legacy message/stack values are deliberately never accessed; pathname is
  // type-checked for compatibility, but its contents are never used or logged.
  const digest = typeof parsed.digest === "string" && isSafeDigest(parsed.digest)
    ? parsed.digest
    : undefined;

  const event = {
    type: "client-error",
    source: parsed.source,
    errorName: typeof parsed.errorName === "string" ? parsed.errorName : null,
    digest: digest ?? null,
    route: typeof parsed.route === "string" ? parsed.route : "other",
    // Server-side timestamp — client time is never accepted.
    at: new Date().toISOString()
  };

  console.error(JSON.stringify(event));
  return NextResponse.json({ ok: true }, { status: 202 });
}
