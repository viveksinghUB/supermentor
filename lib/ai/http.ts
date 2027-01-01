import { NextResponse } from "next/server";
import type { TutorReply } from "@/lib/types";
import { safeError } from "./model";
import type { Turn } from "./prompt";

const HEADERS = { "Cache-Control": "private, no-store" };

export function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: HEADERS });
}

export function readHistory(value: unknown): Turn[] {
  if (!Array.isArray(value)) return [];
  return value.slice(-8).filter(
    (item): item is Turn =>
      (item?.role === "student" || item?.role === "mentor") && typeof item.text === "string" && item.text !== "",
  );
}

/** One JSON object on each line: the lesson reply if there is one, then pieces of the answer, then how it ended. */
export function streamAnswer(words: AsyncGenerator<string>, reply?: TutorReply) {
  const encoder = new TextEncoder();
  const line = (value: unknown) => encoder.encode(`${JSON.stringify(value)}\n`);
  return new Response(
    new ReadableStream({
      async start(controller) {
        if (reply) controller.enqueue(line({ reply }));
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
