import { NextResponse } from "next/server";
import { servicesData } from "@/config/services-data";
import { areaPages } from "@/config/area-data";
import { hasValidBearerToken } from "@/lib/server-auth";

export const dynamic = "force-dynamic";

/** Keep API diagnostics private and prevent credential-bearing referrers. */
function privateJson(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      "Referrer-Policy": "no-referrer"
    }
  });
}

export async function GET(req: Request) {
  if (!hasValidBearerToken(req, process.env.CRON_SECRET)) {
    return privateJson({ error: "Unauthorized" }, 401);
  }

  const apiKey = process.env.PAGESPEED_API_KEY;
  const baseUrl = "https://www.klservisrumah.my";
  const paths = [
    "/",
    "/services",
    "/contact",
    ...Object.keys(servicesData).map((slug) => `/services/${slug}`),
    ...areaPages.slice(0, 6).map((area) => `/areas/${area.slug}`)
  ];

  if (!apiKey) {
    return privateJson({
      ok: true,
      mode: "dry-run",
      message: "Set PAGESPEED_API_KEY to run live PageSpeed checks.",
      queuedUrls: paths.map((path) => `${baseUrl}${path}`)
    });
  }

  const results = await Promise.all(
    paths.slice(0, 10).map(async (path) => {
      const url = `${baseUrl}${path}`;
      const endpoint = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=mobile&key=${apiKey}`;
      try {
        const response = await fetch(endpoint, {
          cache: "no-store",
          signal: AbortSignal.timeout(8_000)
        });
        if (!response.ok) return { url, ok: false, status: response.status };

        const json = await response.json();
        const score = json.lighthouseResult?.categories?.performance?.score;
        if (typeof score !== "number" || !Number.isFinite(score)) {
          return { url, ok: false, error: "Invalid PageSpeed response" };
        }
        return { url, ok: true, performanceScore: Math.round(score * 100) };
      } catch {
        // Keep one transient upstream failure from failing the entire run, and
        // never echo upstream exception text or request details to callers.
        return { url, ok: false, error: "PageSpeed request failed" };
      }
    })
  );

  return privateJson({ ok: true, checkedAt: new Date().toISOString(), results });
}
