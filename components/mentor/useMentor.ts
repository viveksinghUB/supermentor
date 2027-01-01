"use client";

import { useEffect, useRef, useState } from "react";
import { readLines } from "@/lib/ai/lines";
import { soundsUnsafe, splitAnswer } from "@/lib/mentor/chat";
import type { ChatMessage } from "@/lib/types";

/** Kept for this tab only: students often share a phone or a school computer. */
const KEY = "supermentor.chat.v1";

function nid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/** The open conversation on the home page. */
export function useMentor(classLevel: number) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  /** The question to send again after one that got no answer. */
  const [failed, setFailed] = useState("");
  const stopper = useRef<AbortController | null>(null);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      setMessages(JSON.parse(window.sessionStorage.getItem(KEY) ?? "[]") as ChatMessage[]);
    } catch {
      // A chat that cannot be read starts again.
    }
    return () => stopper.current?.abort();
  }, []);

  useEffect(() => {
    // The first run sees the empty list from before the saved chat was read.
    if (!loaded.current) {
      loaded.current = true;
      return;
    }
    if (busy) return;
    try {
      window.sessionStorage.setItem(KEY, JSON.stringify(messages.slice(-60)));
    } catch {
      // Storage can be full or blocked. The chat still works until the page closes.
    }
  }, [messages, busy]);

  async function ask(text: string, before: ChatMessage[]) {
    const stop = new AbortController();
    stopper.current = stop;
    const current = () => stopper.current === stop;
    const add = (role: ChatMessage["role"], words: string) =>
      setMessages((list) => [...list, { id: nid(), role, text: words }]);
    setBusy(true);
    setFailed("");
    setMessages([...before, { id: nid(), role: "student", text }]);

    const id = nid();
    let answer = "";
    let ended = false;
    try {
      const response = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: stop.signal,
        body: JSON.stringify({
          text,
          classLevel,
          history: before
            .filter((item) => item.role !== "system")
            .slice(-8)
            .map((item) => ({ role: item.role, text: splitAnswer(item.text).text.slice(0, 1500) })),
        }),
      });
      if (!response.ok || !response.body) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error);
      }
      for await (const event of readLines<{ text?: string; done?: boolean }>(response.body)) {
        if (!current()) return;
        if (event.text) {
          answer += event.text;
          const now: ChatMessage = { id, role: "mentor", text: answer, ai: true };
          setMessages((list) =>
            list.at(-1)?.id === id ? [...list.slice(0, -1), now] : [...list, now],
          );
        }
        if (event.done) ended = true;
      }
      if (!ended) add("system", "The answer was cut off. Ask again to get the rest.");
    } catch (error) {
      if (!current() || stop.signal.aborted) return;
      if (answer) {
        add("system", "The answer was cut off. Ask again to get the rest.");
      } else {
        // A failed fetch has the browser's own wording, which means nothing to a student.
        const known = error instanceof Error && error.name === "Error" && error.message;
        add("system", known || "No connection just now. Check your internet and try again.");
        setFailed(text);
      }
    } finally {
      if (current()) setBusy(false);
    }
  }

  function stop() {
    stopper.current?.abort();
    setBusy(false);
  }

  return {
    messages,
    busy,
    failed,
    /** The student's own words, or the mentor's reading of them, suggest danger. */
    unsafe: messages.some((item) =>
      item.role === "student" ? soundsUnsafe(item.text) : item.ai && splitAnswer(item.text).pointer.help,
    ),
    send: (text: string) => {
      if (!busy && text.trim()) void ask(text.trim(), messages);
    },
    retry: () => {
      const at = messages.findLastIndex((item) => item.role === "student");
      if (!busy && failed) void ask(failed, messages.slice(0, at));
    },
    stop,
    clear: () => {
      stop();
      stopper.current = null;
      setMessages([]);
      setFailed("");
    },
  };
}
