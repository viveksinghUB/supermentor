import { claudeKey } from "@/lib/ai/claude";
import { json } from "@/lib/ai/http";
import { allowCourse, allowTurn, visitorOf } from "@/lib/ai/limits";
import { askJson, safeError } from "@/lib/ai/model";
import { readDraft, readPlan } from "@/lib/courses/own";
import { MOST_PAGES, MOST_PART_PAGES, type PagePicture } from "@/lib/courses/types";
import { checkPrompt, planPrompt, readPlanned, readWritten, writePrompt } from "@/lib/courses/write";

/** A part takes longer to write than a chat answer. Vercel allows up to 300 seconds. */
export const maxDuration = 180;

/** Vercel refuses a request over 4.5 MB before it gets here. */
const MOST_BYTES = 4_400_000;
const BUSY = "The AI is busy just now. Try again in a minute.";
const LIMIT = "Today's limit for new courses is used up. Try again tomorrow.";

/** The page pictures in order, or null if any of them is not a JPEG or a page number is off. */
function readPages(value: unknown, most: number): PagePicture[] | null {
  if (!Array.isArray(value) || value.length < 1 || value.length > most) return null;
  const good = value.every(
    (item, index) =>
      Number.isInteger(item?.page) &&
      item.page >= 1 &&
      (index === 0 || item.page === value[index - 1].page + 1) &&
      typeof item.jpeg === "string" &&
      item.jpeg.startsWith("/9j/") &&
      /^[A-Za-z0-9+/]+=*$/.test(item.jpeg),
  );
  return good ? value.map(({ page, jpeg }) => ({ page, jpeg })) : null;
}

/**
 * Makes a course from pictures of PDF pages, in short calls that the browser strings together:
 * { step: "plan", pages }, then for each part { step: "write", plan, index, pages } and { step: "check", draft, pages }.
 * Nothing is stored here. The pages live only as long as the request.
 */
export async function POST(request: Request) {
  // Other websites must not spend this app's AI allowance from their visitors' browsers.
  if (request.headers.get("sec-fetch-site") === "cross-site") return json({ error: "Not allowed." }, 403);
  const visitor = visitorOf(request);
  if (!allowTurn(visitor)) return json({ error: "Please wait a moment before trying again." }, 429);
  if (Number(request.headers.get("content-length")) > MOST_BYTES) return json({ error: "These pages are too large to send." }, 413);

  let body: Record<string, unknown> | null;
  try {
    const raw = await request.text();
    if (raw.length > MOST_BYTES) return json({ error: "These pages are too large to send." }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ error: "Send a JSON body." }, 400);
  }

  const step = body?.step;
  const pages = readPages(body?.pages, step === "plan" ? MOST_PAGES : MOST_PART_PAGES);
  if (!body || !pages) return json({ error: "Choose the pages again." }, 400);
  // Only Claude reads pictures here. The Nemotron model in lib/ai/model.ts reads words alone.
  if (!claudeKey()) return json({ error: "Courses need the Claude AI, which is off in this copy of the app." }, 503);

  try {
    if (step === "plan") {
      if (!allowCourse(visitor, "start")) return json({ error: LIMIT }, 429);
      return json(readPlanned(await askJson(planPrompt(pages), request.signal), pages));
    }
    if (step === "write") {
      let plan;
      try {
        plan = readPlan(body.plan, 1, 9999);
      } catch {
        return json({ error: "Something went wrong. Start the course again." }, 400);
      }
      const index = Number(body.index);
      const part = Number.isInteger(index) ? plan.parts[index] : undefined;
      if (!part) return json({ error: "Something went wrong. Start the course again." }, 400);
      if (!allowCourse(visitor, "step")) return json({ error: LIMIT }, 429);
      return json({ draft: readWritten(await askJson(writePrompt(plan, index, pages), request.signal), part, index) });
    }
    const draft = step === "check" ? readDraft(body.draft) : undefined;
    if (!draft) return json({ error: "Something went wrong. Start the course again." }, 400);
    if (!allowCourse(visitor, "step")) return json({ error: LIMIT }, 429);
    const { prompt, keep } = checkPrompt(draft, pages);
    const part = keep(await askJson(prompt, request.signal));
    return json(part ? { part } : { unsure: true });
  } catch (error) {
    console.error(`Course step "${String(step).slice(0, 10)}" failed:`, safeError(error));
    return json({ error: BUSY }, 502);
  }
}
