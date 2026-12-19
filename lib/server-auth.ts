import { timingSafeEqual } from "node:crypto";

/**
 * Validate a bearer credential without accepting secrets in URLs, where they
 * can be copied into request logs, browser history, or referrer data.
 */
export function hasValidBearerToken(request: Request, secret: string | undefined): boolean {
  if (!secret) return false;

  const authorization = request.headers.get("authorization") ?? "";
  const match = /^Bearer\s+([^\s]+)$/i.exec(authorization.trim());
  if (!match) return false;

  const provided = Buffer.from(match[1], "utf8");
  const expected = Buffer.from(secret, "utf8");
  if (provided.byteLength !== expected.byteLength) return false;
  return timingSafeEqual(provided, expected);
}
