const SAFE_ERROR_NAMES = new Set([
  "Error",
  "TypeError",
  "RangeError",
  "ReferenceError",
  "SyntaxError",
  "URIError",
  "EvalError",
  "AggregateError"
]);

const SAFE_DIGEST_PATTERN = /^[a-f\d]{1,64}$/i;

export type ErrorRouteCategory =
  | "home"
  | "services"
  | "blog"
  | "pricing"
  | "areas"
  | "tools"
  | "localized"
  | "other";

/** Return an error class from a short fixed allowlist, never its message. */
export function safeErrorName(error: unknown): string {
  if (!(error instanceof Error)) return "OtherError";
  try {
    return SAFE_ERROR_NAMES.has(error.name) ? error.name : "OtherError";
  } catch {
    return "OtherError";
  }
}

/** Reduce a URL path to a fixed category so dynamic path data is not sent. */
export function safeRouteCategory(pathname: string): ErrorRouteCategory {
  const pathOnly = pathname.split(/[?#]/, 1)[0] || "/";
  if (pathOnly === "/") return "home";

  const firstSegment = pathOnly.split("/").filter(Boolean)[0]?.toLowerCase();
  if (firstSegment === "ms" || firstSegment === "zh") return "localized";

  switch (firstSegment) {
    case "services": return "services";
    case "blog": return "blog";
    case "pricing": return "pricing";
    case "areas": return "areas";
    case "tools": return "tools";
    default: return "other";
  }
}

/** Digests are opaque identifiers; reject arbitrary text as a log channel. */
export function safeErrorDigest(value: unknown): string | undefined {
  return typeof value === "string" && SAFE_DIGEST_PATTERN.test(value)
    ? value
    : undefined;
}
