import { json } from "@/lib/ai/http";
import { allowAi, allowTurn, visitorOf } from "@/lib/ai/limits";
import { aiReady, askJson, safeError } from "@/lib/ai/model";
import { checkPrompt, readWritten, readWrongAnswers, UNSURE, writePrompt } from "@/lib/breakdown/add";
import { readOwnProblem } from "@/lib/breakdown/own";

export const maxDuration = 60;

const BUSY = "The AI tutor is busy just now. Try again in a minute.";

/**
 * Turns a student's problem into one like the ready-made ones, in two calls so that each stays short:
 * { text } writes it, then { problem, wrongAnswers } solves it again and compares.
 */
export async function POST(request: Request) {
  // Other websites must not spend this app's AI allowance from their visitors' browsers.
  if (request.headers.get("sec-fetch-site") === "cross-site") return json({ error: "Not allowed." }, 403);
  const visitor = visitorOf(request);
  if (!allowTurn(visitor)) return json({ error: "Please wait a moment before trying again." }, 429);

  let body: { text?: unknown; problem?: unknown; wrongAnswers?: unknown } | null;
  try {
    const raw = await request.text();
    if (raw.length > 60_000) return json({ error: "That problem is too long." }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ error: "Send a JSON body." }, 400);
  }

  const text = typeof body?.text === "string" ? body.text.trim() : "";
  const problem = body?.problem ? readOwnProblem(body.problem) : undefined;
  const wrongAnswers = readWrongAnswers(body?.wrongAnswers);
  if (!problem || !wrongAnswers) {
    if (body?.problem) return json({ error: "Something went wrong. Try adding the problem again." }, 400);
    if (text.length < 10) return json({ error: "Type the full question first." }, 400);
    if (text.length > 1500) return json({ error: "Keep the question under 1,500 letters." }, 400);
  }
  if (!aiReady()) return json({ error: "The AI tutor is off, so new problems can't be added now." }, 503);

  const check = problem && wrongAnswers ? checkPrompt(problem, wrongAnswers) : undefined;
  if (check === null) return json({ unsure: UNSURE });
  if (!allowAi(visitor)) return json({ error: BUSY }, 429);
  try {
    if (!check) return json(readWritten(await askJson(writePrompt(text), request.signal), text));
    const kept = check.keep(await askJson(check.prompt, request.signal));
    return json(kept ? { problem: kept } : { unsure: UNSURE });
  } catch (error) {
    console.error("Adding a problem failed:", safeError(error));
    return json({ error: BUSY }, 502);
  }
}
