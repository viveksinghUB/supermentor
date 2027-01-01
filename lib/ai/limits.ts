/**
 * Counts requests in this server's memory. That is enough to stop one visitor or
 * a burst from using up the AI allowance on a single server. Several servers each
 * keep their own count, so a large launch needs a shared store as well.
 */
const WINDOW_MS = 60_000;
const hits = new Map<string, number[]>();

function take(key: string, limit: number) {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [name, times] of hits) if (now - (times.at(-1) ?? 0) > WINDOW_MS) hits.delete(name);
  }
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  const allowed = recent.length < limit;
  if (allowed) recent.push(now);
  hits.set(key, recent);
  return allowed;
}

/** The visitor's network address. A whole school can share one, so the limits leave room for a class. */
export function visitorOf(request: Request) {
  return (
    request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local"
  );
}

export function allowTurn(visitor: string) {
  return take(`turn:${visitor}`, 300);
}

/** NVIDIA's free key allows about 40 requests a minute for the whole app, so the default stays below that. */
export function allowAi(visitor: string) {
  const whole = Number(process.env.AI_REQUESTS_PER_MINUTE) || 36;
  return take(`ai:${visitor}`, Math.max(1, Math.ceil(whole * 0.6))) && take("ai", whole);
}
