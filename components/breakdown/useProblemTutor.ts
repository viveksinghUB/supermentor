"use client";

import { useRef, useState } from "react";
import { readLines } from "@/lib/ai/lines";
import type { BreakdownAsk, Place } from "@/lib/breakdown/ask";
import type { Problem } from "@/lib/breakdown/types";
import type { ChatMessage } from "@/lib/types";

/** The conversation about one problem. */
export function useProblemTutor(problem: Problem) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const count = useRef(0);

  function add(item: Omit<ChatMessage, "id">) {
    const id = String((count.current += 1));
    setMessages((current) => [...current, { ...item, id }]);
    return id;
  }

  /** `label` is what the student's bubble says. For a typed question it is the question. */
  async function send(ask: BreakdownAsk, place: Place, label: string) {
    if (busy) return;
    setBusy(true);
    const history = messages
      .filter((item) => item.role !== "system")
      .slice(-8)
      .map(({ role, text }) => ({ role, text: text.slice(0, 1500) }));
    add({ role: "student", text: label });
    try {
      const response = await fetch("/api/breakdown", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problemId: problem.id,
          own: problem.own ? problem : undefined,
          ask,
          ...place,
          text: ask === "question" ? label : "",
          history,
          // The reading language chosen in the chapter reader.
          lang: window.localStorage.getItem("supermentor.lang") === "hi" ? "hi" : "en",
        }),
      });
      if (response.ok && response.body && response.headers.get("content-type")?.includes("ndjson")) {
        await readAnswer(response.body);
        return;
      }
      const data = (await response.json()) as { text?: string; note?: string; error?: string };
      if (data.note) add({ role: "system", text: data.note });
      add({ role: "mentor", text: data.text ?? data.error ?? "I could not answer just now. Try again in a moment.", ai: true });
    } catch {
      add({ role: "mentor", text: "I could not answer just now. Check your connection and try again." });
    } finally {
      setBusy(false);
    }
  }

  /** Shows an AI answer as it is written. */
  async function readAnswer(body: ReadableStream<Uint8Array>) {
    let id = "";
    let text = "";
    let ended = false;
    try {
      for await (const event of readLines<{ text?: string; done?: boolean }>(body)) {
        if (event.text) {
          text += event.text;
          const now = text;
          if (!id) id = add({ role: "mentor", text: now, ai: true });
          else setMessages((current) => current.map((item) => (item.id === id ? { ...item, text: now } : item)));
        }
        if (event.done) ended = true;
      }
    } catch {
      // Handled below: what has arrived stays on the page.
    }
    if (!ended) add({ role: "system", text: "The answer was cut off. Ask again to get the rest." });
  }

  return { messages, busy, send };
}

export type ProblemTutor = ReturnType<typeof useProblemTutor>;
