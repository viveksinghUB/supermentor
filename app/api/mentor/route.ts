import { json, readHistory, streamAnswer } from "@/lib/ai/http";
import { allowAi, allowTurn, visitorOf } from "@/lib/ai/limits";
import { aiReady, safeError, startAnswer } from "@/lib/ai/model";
import { mentorPrompt } from "@/lib/mentor/chat";

export const maxDuration = 60;

/** The open chat on the home page. It uses the same AI, limits and access code as the chapter tutor. */
export async function POST(request: Request) {
  // Other websites must not spend this app's AI allowance from their visitors' browsers.
  if (request.headers.get("sec-fetch-site") === "cross-site") return json({ error: "Not allowed." }, 403);

  const visitor = visitorOf(request);
  if (!allowTurn(visitor)) return json({ error: "Please wait a moment before asking again." }, 429);

  let body: { text?: unknown; classLevel?: unknown; history?: unknown } | null;
  try {
    const raw = await request.text();
    if (raw.length > 30_000) return json({ error: "That message is too long." }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ error: "Send a JSON body." }, 400);
  }
  const text = typeof body?.text === "string" ? body.text.trim().slice(0, 2000) : "";
  if (!text) return json({ error: "Type a message first." }, 400);
  const classLevel = [9, 10, 11, 12].find((level) => level === body?.classLevel) ?? 10;

  if (!aiReady()) {
    return json({ error: "The chat is switched off on this copy. The study tools below still work." }, 503);
  }
  if (!allowAi(visitor, { chat: true })) {
    return json({ error: "SuperMentor has had a lot of questions. Try again in a minute, or open a study tool below." }, 429);
  }
  try {
    const prompt = mentorPrompt({ classLevel, text, history: readHistory(body?.history) });
    return streamAnswer(await startAnswer(prompt, request.signal));
  } catch (error) {
    console.error("AI chat failed:", safeError(error));
    return json({ error: "SuperMentor could not answer just now. Try again, or open a study tool below." }, 503);
  }
}
