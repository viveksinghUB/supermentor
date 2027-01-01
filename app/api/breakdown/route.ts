import { json, readHistory, streamAnswer } from "@/lib/ai/http";
import { allowAi, allowTurn, visitorOf } from "@/lib/ai/limits";
import { aiReady, safeError, startAnswer } from "@/lib/ai/model";
import { getProblem } from "@/lib/breakdown";
import { readOwnProblem } from "@/lib/breakdown/own";
import { BREAKDOWN_ASKS, breakdownPrompt, preparedAnswer, type BreakdownAsk, type Place } from "@/lib/breakdown/ask";

export const maxDuration = 60;

function within(value: unknown, length: number) {
  return Number.isInteger(value) && (value as number) >= 0 && (value as number) < length;
}

/** Explains one problem. It uses the same AI, limits and access code as the chapter tutor. */
export async function POST(request: Request) {
  // Other websites must not spend this app's AI allowance from their visitors' browsers.
  if (request.headers.get("sec-fetch-site") === "cross-site") return json({ error: "Not allowed." }, 403);

  const visitor = visitorOf(request);
  if (!allowTurn(visitor)) return json({ error: "Please wait a moment before asking again." }, 429);

  let body: {
    problemId?: unknown;
    /** A problem the student added. It lives in their browser, so the browser sends it. */
    own?: unknown;
    ask?: unknown;
    part?: unknown;
    practice?: unknown;
    text?: unknown;
    history?: unknown;
    lang?: unknown;
  } | null;
  try {
    const raw = await request.text();
    if (raw.length > 30_000) return json({ error: "That message is too long." }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ error: "Send a JSON body." }, 400);
  }

  const problem = body?.own
    ? readOwnProblem(body.own)
    : typeof body?.problemId === "string"
      ? getProblem(body.problemId)
      : undefined;
  if (!body || !problem) return json({ error: "Unknown problem." }, 400);

  const ask: BreakdownAsk = BREAKDOWN_ASKS.find((name) => name === body.ask) ?? "question";
  const text = typeof body.text === "string" ? body.text.trim().slice(0, 2000) : "";
  if (ask === "question" && !text) return json({ error: "Type a question first." }, 400);
  const place: Place = {
    part: within(body.part, problem.parts.length) ? (body.part as number) : 0,
    practice: within(body.practice, problem.practice.length) ? (body.practice as number) : null,
  };

  const prepared = (note?: string) => json({ note, text: preparedAnswer(problem, ask, place) });
  if (!aiReady()) {
    return prepared(
      ask === "question" ? "The AI tutor is off, so it can't answer typed questions. This is the explanation from the solution." : undefined,
    );
  }
  const busy = "The AI tutor is busy just now. This is the explanation from the solution.";
  if (!allowAi(visitor)) return prepared(busy);
  try {
    const prompt = breakdownPrompt({
      problem,
      ask,
      place,
      text,
      history: readHistory(body.history),
      hindi: body.lang === "hi",
    });
    return streamAnswer(await startAnswer(prompt, request.signal));
  } catch (error) {
    console.error("AI breakdown failed:", safeError(error));
    return prepared(busy);
  }
}
