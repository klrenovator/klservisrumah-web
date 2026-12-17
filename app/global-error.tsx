"use client";

import { useEffect } from "react";
import {
  safeErrorDigest,
  safeErrorName,
  safeRouteCategory
} from "@/components/error-reporter";

/**
 * Last-resort error boundary — rendered when the root layout itself fails
 * (no providers, no language context, no translations yet available).
 *
 * The visible copy is therefore kept in plain English so it remains
 * serviceable in that edge case. Browser locale is respected via the
 * `lang` attribute on <html>.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Send only allowlisted diagnostics; never transmit raw message or stack.
    try {
      const payload = JSON.stringify({
        source: "global-error-boundary",
        errorName: safeErrorName(error),
        digest: safeErrorDigest(error.digest),
        route: safeRouteCategory(window.location.pathname)
      });
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/error-log", blob);
    } catch {
      // Never throw inside the error boundary of last resort.
    }
  }, [error]);

  return (
    <html lang="en-MY">
      <body>
        <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", fontFamily: "system-ui, sans-serif", padding: 24 }}>
          <section style={{ maxWidth: 620, textAlign: "center" }}>
            <h1 style={{ color: "#075985", fontSize: 36, marginBottom: 12 }}>KL Servis Rumah is temporarily unavailable</h1>
            <p style={{ color: "#475569", lineHeight: 1.7 }}>Please try again. If the issue continues, contact our dispatch desk through the contact page.</p>
            {/* Brand colors restored per owner request (klrenovator.com reference). Original vibrant #0284C7/#25D366. */}
            <button onClick={reset} style={{ marginTop: 24, background: "#0284C7", color: "white", border: 0, borderRadius: 12, padding: "12px 18px", fontWeight: 800 }}>Try again</button>
          </section>
        </main>
      </body>
    </html>
  );
}
