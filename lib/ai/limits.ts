/**
 * Counts requests in this server's memory. That is enough to stop one visitor or
 * a burst from using up the AI allowance on a single server. Several servers each
 * keep their own count, so a large launch needs a shared store as well.
 */
const WINDOW_MS = 60_000;
const GUESS_MS = 10 * WINDOW_MS;
const DAY_MS = 86_400_000;
const today = { from: 0, answers: 0, chats: 0 };
const hits = new Map<string, number[]>();

function take(key: string, limit: number, windowMs = WINDOW_MS) {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [name, times] of hits) if (now - (times.at(-1) ?? 0) > DAY_MS) hits.delete(name);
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
function takeToday(chat: boolean) {
  const now = Date.now();
  if (now - today.from > DAY_MS) Object.assign(today, { from: now, answers: 0, chats: 0 });
  const whole = Number(process.env.AI_ANSWERS_PER_DAY) || 300;
  if (today.answers >= whole) return false;
  // The home chat is open to any subject, so it may not use up the chapter tutors' share of the day.
  if (chat && today.chats >= Math.ceil(whole * 0.6)) return false;
  today.answers += 1;
  if (chat) today.chats += 1;
  return true;
}

/** NVIDIA's free key allows about 40 requests a minute for the whole app, so the default stays below that. */
export function allowAi(visitor: string, { chat = false } = {}) {
  const whole = Number(process.env.AI_REQUESTS_PER_MINUTE) || 36;
  return take(`ai:${visitor}`, Math.max(1, Math.ceil(whole * 0.6))) && take("ai", whole) && takeToday(chat);
}

/** The most AI calls one course can take: reading it, then writing and checking up to 6 parts, twice if need be. */
const CALLS_PER_COURSE = 1 + 6 * 2 * 2;

/**
 * Courses made from PDFs have a daily allowance of their own, so they can't use up the tutors' answers.
 * One address may use half of it. "start" is the first call of a course, "step" is every later one.
 */
export function allowCourse(visitor: string, call: "start" | "step") {
  const courses = Number(process.env.COURSES_PER_DAY) || 10;
  const most = call === "start" ? courses : courses * (CALLS_PER_COURSE - 1);
  return take(`course-${call}:${visitor}`, Math.ceil(most / 2), DAY_MS) && take(`course-${call}`, most, DAY_MS);
}

/** One browser can post 10 times in 10 minutes. A school behind one address gets room for a class. */
export function allowPost(person: string, visitor: string) {
  return take(`post:${person}`, 10, GUESS_MS) && take(`posts:${visitor}`, 120, GUESS_MS);
}

/** Likes, dislikes and reports. */
export function allowTap(visitor: string) {
  return take(`tap:${visitor}`, 300);
}
