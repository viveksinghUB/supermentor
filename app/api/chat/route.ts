import { NextResponse } from "next/server";
import { allowAi, allowTurn, visitorOf } from "@/lib/ai/limits";
import { aiReady, safeError, startAnswer } from "@/lib/ai/model";
import { buildMessages, type Ask, type Turn } from "@/lib/ai/prompt";
import { getPack } from "@/lib/packs";
import { applyStudentTurn, choosePath, explainStep, initialState, summarizeTopic } from "@/lib/tutor";
import type { Familiarity, TutorReply, TutorState } from "@/lib/types";

export const maxDuration = 60;

const HEADERS = { "Cache-Control": "private, no-store" };
const BUSY_NOTE = "The AI tutor is busy just now, so this answer comes from the chapter notes.";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: HEADERS });
}

function readHistory(value: unknown): Turn[] {
  if (!Array.isArray(value)) return [];
  return value.slice(-8).filter(
    (item): item is Turn =>
      (item?.role === "student" || item?.role === "mentor") && typeof item.text === "string" && item.text !== "",
  );
}

/** One JSON object on each line: the reply first, then pieces of the answer, then how it ended. */
function stream(reply: TutorReply, words: AsyncGenerator<string>) {
  const encoder = new TextEncoder();
  const line = (value: unknown) => encoder.encode(`${JSON.stringify(value)}\n`);
  return new Response(
    new ReadableStream({
      async start(controller) {
        controller.enqueue(line({ reply: { ...reply, messages: [] } }));
        try {
          for await (const text of words) controller.enqueue(line({ text }));
          controller.enqueue(line({ done: true }));
        } catch (error) {
          console.error("AI answer stopped early:", safeError(error));
          try {
            controller.enqueue(line({ cut: true }));
          } catch {
            return; // The student left the page.
          }
        }
        controller.close();
      },
    }),
    { headers: { ...HEADERS, "Content-Type": "application/x-ndjson; charset=utf-8", "X-Accel-Buffering": "no" } },
  );
}

export async function POST(request: Request) {
  // Other websites must not spend this app's AI allowance from their visitors' browsers.
  if (request.headers.get("sec-fetch-site") === "cross-site") return json({ error: "Not allowed." }, 403);

  const visitor = visitorOf(request);
  if (!allowTurn(visitor)) {
    return json({ error: "Please wait a moment before asking again." }, 429);
  }

  let raw = "";
  try {
    raw = await request.text();
  } catch {
    return json({ error: "Send a JSON body." }, 400);
  }
  if (raw.length > 30_000) {
    return json({ error: "That message is too long." }, 413);
  }

  let body: {
    text?: string;
    topicId?: string;
    state?: TutorState;
    earlierSession?: boolean;
    override?: Familiarity | null;
    repair?: string | null;
    ask?: string;
    history?: unknown;
    lang?: string;
  };

  try {
    body = JSON.parse(raw) as typeof body;
  } catch {
    return json({ error: "Send a JSON body." }, 400);
  }

  const topicId = body.topicId || body.state?.topicId || "c10-05";
  const pack = getPack(topicId);
  if (!pack) {
    return json({ error: "Unknown topic." }, 400);
  }

  const text = typeof body.text === "string" ? body.text.slice(0, 2000) : "";
  const state = body.state?.topicId === topicId ? body.state : initialState(topicId);
  const earlierSession = Boolean(body.earlierSession);
  const override = body.override === "new" || body.override === "seen" ? body.override : null;
  const repair = typeof body.repair === "string" ? body.repair.slice(0, 80) : null;
  const ask: Ask = body.ask === "explain" || body.ask === "summarize" ? body.ask : "question";

  // The lesson script always decides the phase, the marks and a prepared answer.
  // The AI only rewrites replies marked "open", where the student asked something.
  const { open, ...reply } =
    ask === "explain"
      ? explainStep(state)
      : ask === "summarize"
        ? summarizeTopic(state)
        : override
          ? choosePath(state, override, earlierSession)
          : applyStudentTurn(state, text, { earlierSession, repair });

  if (!open || !aiReady()) return json(reply);

  const fromNotes = () =>
    json({ ...reply, messages: [{ role: "system", text: BUSY_NOTE }, ...reply.messages] } satisfies TutorReply);
  if (!allowAi(visitor)) return fromNotes();
  try {
    const messages = buildMessages({
      pack,
      state: reply.state,
      history: readHistory(body.history),
      ask,
      text,
      hindi: body.lang === "hi",
    });
    return stream(reply, await startAnswer(messages, request.signal));
  } catch (error) {
    console.error("AI answer failed:", safeError(error));
    return fromNotes();
  }
}
