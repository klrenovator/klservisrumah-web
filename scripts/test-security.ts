import assert from "node:assert/strict";
import { POST as errorLogPost } from "../app/api/error-log/route";
import { GET as indexNowGet } from "../app/api/indexnow/route";
import { GET as perfCheckGet } from "../app/api/cron/perf-check/route";
import { POST as inquiryPost } from "../app/api/inquiry/route";
import { hasValidBearerToken } from "../lib/server-auth";
import {
  safeErrorDigest,
  safeErrorName,
  safeRouteCategory
} from "../lib/error-diagnostics";

const encoder = new TextEncoder();
let requestId = 0;

function requestIp() {
  requestId += 1;
  return `198.51.${Math.floor(requestId / 250)}.${(requestId % 250) + 1}`;
}

async function postInquiry(body: BodyInit, headers: HeadersInit) {
  return inquiryPost(new Request("https://preview.test/api/inquiry", {
    method: "POST",
    headers,
    body
  }));
}

async function testInquiryRoute() {
  const form = new URLSearchParams({
    lang: "en",
    name: "  Synthetic Test Customer  ",
    area: "Klang",
    service: "House Painting Services",
    message: "Please send a quote"
  });
  let response = await postInquiry(form, {
    "content-type": "application/x-www-form-urlencoded"
  });
  assert.equal(response.status, 302);
  assert.equal(response.headers.get("cache-control"), "private, no-store");
  assert.equal(response.headers.get("referrer-policy"), "no-referrer");
  const location = new URL(response.headers.get("location") ?? "");
  assert.equal(location.origin, "https://wa.me");
  assert.equal(location.pathname, "/601116627349");
  const message = location.searchParams.get("text") ?? "";
  assert.match(message, /Synthetic Test Customer/);
  assert.match(message, /Klang/);
  assert.match(message, /House Painting Services/);
  assert.match(message, /Please send a quote/);

  response = await postInquiry("name=x", { "content-type": "application/json" });
  assert.equal(response.status, 415);
  response = await postInquiry(
    "lang=en&area=Klang&area=Klang&service=Painting",
    { "content-type": "application/x-www-form-urlencoded" }
  );
  assert.equal(response.status, 400, "duplicate fields are rejected");
  response = await postInquiry(
    "lang=en&area=Klang&service=Painting&extra=x",
    { "content-type": "application/x-www-form-urlencoded" }
  );
  assert.equal(response.status, 400, "unknown fields are rejected");
  response = await postInquiry(
    "lang=en&area=Klang&service=Painting",
    { "content-type": "application/x-www-form-urlencoded" }
  );
  assert.equal(response.status, 302, "optional fields may be omitted for older forms");

  const prefix = "lang=en&area=Klang&service=Painting&message=";
  const exact = prefix + "x".repeat(32 * 1024 - prefix.length);
  assert.equal(encoder.encode(exact).byteLength, 32 * 1024);
  response = await postInquiry(exact, {
    "content-type": "application/x-www-form-urlencoded"
  });
  assert.equal(response.status, 302, "the exact actual-byte limit is accepted");
  const oversized = prefix + "x".repeat(32 * 1024 + 1 - prefix.length);
  assert.equal(encoder.encode(oversized).byteLength, 32 * 1024 + 1);
  response = await postInquiry(oversized, {
    "content-type": "application/x-www-form-urlencoded"
  });
  assert.equal(response.status, 413);

  let cancelled = false;
  let sent = false;
  const stream = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (!sent) {
        sent = true;
        controller.enqueue(encoder.encode(oversized));
      } else {
        controller.close();
      }
    },
    cancel() {
      cancelled = true;
    }
  });
  const streamedRequestInit: RequestInit & { duplex: "half" } = {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
      "content-length": "1"
    },
    body: stream,
    duplex: "half"
  };
  response = await inquiryPost(new Request("https://preview.test/api/inquiry", streamedRequestInit));
  assert.equal(response.status, 413, "actual stream bytes override understated Content-Length");
  assert.equal(cancelled, true, "oversized stream is best-effort cancelled");
}

async function testBearerAndProtectedRoutes() {
  const secret = "synthetic-long-token-0123456789";
  assert.equal(hasValidBearerToken(new Request("https://test.local", {
    headers: { authorization: `Bearer ${secret}` }
  }), secret), true);
  assert.equal(hasValidBearerToken(new Request(`https://test.local/?secret=${secret}`), secret), false);
  assert.equal(hasValidBearerToken(new Request("https://test.local", {
    headers: { authorization: "Bearer wrong-token" }
  }), secret), false);

  const priorIndexNow = process.env.INDEXNOW_SECRET;
  const priorCron = process.env.CRON_SECRET;
  const priorPageSpeed = process.env.PAGESPEED_API_KEY;
  const originalFetch = globalThis.fetch;
  try {
    process.env.INDEXNOW_SECRET = secret;
    let outboundIndexNowCalls = 0;
    globalThis.fetch = async (input, init) => {
      outboundIndexNowCalls += 1;
      assert.equal(String(input), "https://api.indexnow.org/indexnow");
      assert.ok(init?.signal instanceof AbortSignal, "outbound request has a bounded timeout");
      return new Response(null, { status: 200 });
    };

    let response = await indexNowGet(new Request(
      `https://preview.test/api/indexnow?secret=${secret}`
    ));
    assert.equal(response.status, 401, "query-string credentials are rejected");
    response = await indexNowGet(new Request("https://preview.test/api/indexnow", {
      headers: { authorization: `Bearer ${secret}` }
    }));
    assert.equal(response.status, 200);
    assert.equal(outboundIndexNowCalls, 1);
    assert.equal(response.headers.get("cache-control"), "private, no-store");

    process.env.CRON_SECRET = secret;
    delete process.env.PAGESPEED_API_KEY;
    response = await perfCheckGet(new Request(
      `https://preview.test/api/cron/perf-check?secret=${secret}`
    ));
    assert.equal(response.status, 401, "cron query-string credentials are rejected");
    response = await perfCheckGet(new Request("https://preview.test/api/cron/perf-check", {
      headers: { authorization: `Bearer ${secret}` }
    }));
    assert.equal(response.status, 200, "bearer-authorized dry-run remains available");
    assert.equal(response.headers.get("cache-control"), "private, no-store");
  } finally {
    globalThis.fetch = originalFetch;
    if (priorIndexNow === undefined) delete process.env.INDEXNOW_SECRET;
    else process.env.INDEXNOW_SECRET = priorIndexNow;
    if (priorCron === undefined) delete process.env.CRON_SECRET;
    else process.env.CRON_SECRET = priorCron;
    if (priorPageSpeed === undefined) delete process.env.PAGESPEED_API_KEY;
    else process.env.PAGESPEED_API_KEY = priorPageSpeed;
  }
}

async function testSafeDiagnosticsAndBoundedRateMap() {
  assert.equal(safeErrorName(new TypeError("synthetic message")), "TypeError");
  const hostileError = new Error("synthetic message");
  Object.defineProperty(hostileError, "name", { get() { throw new Error("getter"); } });
  assert.equal(safeErrorName(hostileError), "OtherError");
  assert.equal(safeRouteCategory("/blog/private-customer?email=example"), "blog");
  assert.equal(safeRouteCategory("/zh/private-customer"), "localized");
  assert.equal(safeErrorDigest("deadBEEF"), "deadBEEF");
  assert.equal(safeErrorDigest("not-a-safe-digest@example"), undefined);

  const savedError = console.error;
  const logged: string[] = [];
  console.error = (entry?: unknown) => logged.push(String(entry));
  try {
    const secret = "PRIVATE_SYNTHETIC_CONTENT_91a8";
    const body = JSON.stringify({
      source: "error-boundary",
      errorName: "TypeError",
      route: "localized",
      digest: "cafe1234",
      message: secret,
      stack: secret,
      pathname: "/private/customer"
    });
    const ip = requestIp();
    let response = await errorLogPost(new Request("https://preview.test/api/error-log", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": ip },
      body
    }));
    assert.equal(response.status, 202);
    assert.equal(logged.length, 1);
    assert.ok(!logged[0].includes(secret));
    assert.ok(!logged[0].includes("/private/customer"));
    const event = JSON.parse(logged[0]);
    assert.deepEqual(Object.keys(event).sort(), ["at", "digest", "errorName", "route", "source", "type"].sort());

    for (let i = 0; i < 21; i += 1) {
      response = await errorLogPost(new Request("https://preview.test/api/error-log", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": ip },
        body: JSON.stringify({ source: "window.onerror", route: "home" })
      }));
      assert.equal(response.status, 202);
    }
    const countAfterLimit = logged.length;
    assert.equal(countAfterLimit, 20, "same-IP events stop logging after the configured local threshold");

    // Flood unique synthetic IP keys to prove the retained process-local Map
    // has a hard cap and does not grow without bound.
    for (let i = 0; i < 5_001; i += 1) {
      response = await errorLogPost(new Request("https://preview.test/api/error-log", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-forwarded-for": `203.0.${Math.floor(i / 250)}.${(i % 250) + 1}`
        },
        body: JSON.stringify({ source: "window.onerror", route: "home" })
      }));
      assert.equal(response.status, 202);
    }
    assert.equal(logged.length - countAfterLimit, 4_999, "the 5,000-entry local cap drops additional new-IP diagnostics");
  } finally {
    console.error = savedError;
  }
}

await testInquiryRoute();
await testBearerAndProtectedRoutes();
await testSafeDiagnosticsAndBoundedRateMap();
console.log("Security smoke tests passed: bounded native inquiry, bearer-only API auth, safe diagnostics, capped local throttling.");
