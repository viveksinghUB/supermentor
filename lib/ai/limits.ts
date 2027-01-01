/**
 * Counts requests in this server's memory. That is enough to stop one visitor or
 * a burst from using up the AI allowance on a single server. Several servers each
 * keep their own count, so a large launch needs a shared store as well.
 */
const WINDOW_MS = 60_000;
const GUESS_MS = 10 * WINDOW_MS;
const DAY_MS = 86_400_000;
const today = { from: 0, answers: 0 };
const hits = new Map<string, number[]>();

function take(key: string, limit: number, windowMs = WINDOW_MS) {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [name, times] of hits) if (now - (times.at(-1) ?? 0) > GUESS_MS) hits.delete(name);
  }
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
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

/** Tries at the access code. The limit leaves room for a class behind one address to sign in together. */
export function allowGuess(visitor: string) {
  return take(`guess:${visitor}`, 20, GUESS_MS);
}

/** Every AI answer costs money, so a shared link gets a daily cap as well. */
function takeToday() {
  const now = Date.now();
  if (now - today.from > DAY_MS) Object.assign(today, { from: now, answers: 0 });
  if (today.answers >= (Number(process.env.AI_ANSWERS_PER_DAY) || 300)) return false;
  today.answers += 1;
  return true;
}

/** NVIDIA's free key allows about 40 requests a minute for the whole app, so the default stays below that. */
export function allowAi(visitor: string) {
  const whole = Number(process.env.AI_REQUESTS_PER_MINUTE) || 36;
  return take(`ai:${visitor}`, Math.max(1, Math.ceil(whole * 0.6))) && take("ai", whole) && takeToday();
}

/** One browser can post 10 times in 10 minutes. A school behind one address gets room for a class. */
export function allowPost(person: string, visitor: string) {
  return take(`post:${person}`, 10, GUESS_MS) && take(`posts:${visitor}`, 120, GUESS_MS);
}

/** Likes, dislikes and reports. */
export function allowTap(visitor: string) {
  return take(`tap:${visitor}`, 300);
}
