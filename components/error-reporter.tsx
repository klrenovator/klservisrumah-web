"use client";

import { useEffect } from "react";
import {
  safeErrorName,
  safeRouteCategory
} from "@/lib/error-diagnostics";

/**
 * Global client error beacon. Reports only a small diagnostic allowlist to
 * `/api/error-log`; free-form error messages and stacks are never transmitted.
 * The server independently validates every field because client code is not a
 * security boundary.
 */

const MAX_REPORTS_PER_PAGE = 10;
const reportKeys = new Set<string>();
let reportCount = 0;

function send(report: {
  source: "window.onerror" | "unhandledrejection";
  errorName: string;
  digest?: string;
}): void {
  if (reportCount >= MAX_REPORTS_PER_PAGE) return;

  const key = `${report.source}:${report.errorName}:${report.digest ?? ""}`.slice(0, 200);
  if (reportKeys.has(key)) return;
  reportKeys.add(key);
  reportCount += 1;

  try {
    const payload = JSON.stringify({
      ...report,
      route: safeRouteCategory(window.location.pathname)
    });
    const blob = new Blob([payload], { type: "application/json" });
    if (!navigator.sendBeacon("/api/error-log", blob)) {
      // Beacon unavailable (rare) — fire-and-forget fetch fallback.
      void fetch("/api/error-log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
        credentials: "omit"
      }).catch(() => undefined);
    }
  } catch {
    // Reporting must never itself throw.
  }
}

export function ErrorReporter() {
  useEffect(() => {
    const onError = (event: ErrorEvent) => {
      // Ignore cross-origin script noise ("Script error.") — it carries no
      // actionable detail and drowns real reports.
      if (event.message === "Script error." && !event.filename) return;
      send({
        source: "window.onerror",
        errorName: safeErrorName(event.error)
      });
    };
    const onRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      send({
        source: "unhandledrejection",
        errorName: reason instanceof Error ? safeErrorName(reason) : "NonErrorRejection"
      });
    };
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  return null;
}
