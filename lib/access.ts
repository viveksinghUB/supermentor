import { createHmac, timingSafeEqual } from "node:crypto";

export const ACCESS_COOKIE = "supermentor_access";

function code() {
  return (process.env.ACCESS_CODE ?? "").trim();
}

/**
 * "open": anyone may use the app. "code": visitors enter the access code first.
 * "unset": this copy would spend money on Claude but has no code yet, so it stays shut.
 * Setting ACCESS_CODE to "off" opens it on purpose.
 */
export function accessMode(): "open" | "code" | "unset" {
  if (code() === "off") return "open";
  if (code()) return "code";
  return process.env.VERCEL && process.env.ANTHROPIC_API_KEY ? "unset" : "open";
}

/** What an unlocked browser holds. It proves the code without storing it, and a new code cancels it. */
export function accessToken() {
  return createHmac("sha256", code()).update("supermentor-access-v1").digest("hex");
}

export function same(a: string, b: string) {
  const digest = (text: string) => createHmac("sha256", "compare").update(text).digest();
  return timingSafeEqual(digest(a), digest(b));
}

export function codeMatches(entered: string) {
  return accessMode() === "code" && same(entered.trim(), code());
}

export function hasAccess(cookie: string | undefined) {
  const mode = accessMode();
  return mode === "open" || (mode === "code" && cookie !== undefined && same(cookie, accessToken()));
}
