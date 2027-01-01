"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { decideFamiliarity } from "@/lib/decision";
import { getPack } from "@/lib/packs";
import { addSession, addWeakSpots, hasTopicSession, markSteady } from "@/lib/progress";
import type { Ask } from "@/lib/ai/prompt";
import { initialState } from "@/lib/tutor";
import type { ChatMessage, Familiarity, TutorReply, TutorState } from "@/lib/types";

export type TutorOptions = {
  /** Weak concept to repair straight away. */
  repair?: string | null;
  /** "seen" starts the short check, "new" starts teaching. */
  path?: string | null;
  /** Open at this step of the lesson. */
  step?: number | null;
  /** Ask whether the topic is new before teaching a topic the student has met. */
  confirm?: boolean;
  /** False when the panel only sits beside a page: opening it is not a study session. */
  record?: boolean;
  /** What is on the open book pages, and the lesson step closest to it. The tutor then answers about the page. */
  reading?: { keys: string[]; step: number } | null;
};

function nid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/** The conversation and lesson position for one topic. Shared by the board and the tutor panel. */
export function useTutor(topicId: string, { repair, path, step, confirm = false, record = true, reading = null }: TutorOptions = {}) {
  const pack = getPack(topicId);
  const [state, setState] = useState<TutorState>(() => initialState(topicId));
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const recorded = useRef(false);
  const booted = useRef("");

  useEffect(() => {
    if (!pack) return;
    const bootKey = [topicId, repair, path, step, confirm].join("|");
    if (booted.current === bootKey) return;
    booted.current = bootKey;
    recorded.current = false;
    const base = initialState(pack.id);
    setMessages([]);
    setSuggestions([]);
    setState(base);
    if (repair) {
      void sendWith(base, "", undefined, repair);
      return;
    }
    if (path === "seen") {
      void sendWith(base, "", "seen");
      return;
    }
    if (confirm && path !== "new" && step == null && hasTopicSession(pack.id)) {
      const decision = decideFamiliarity({ topic: pack.topic, stated: null, earlierSession: true });
      setState({ ...base, phase: "confirm-path", familiarity: decision.familiarity, decision });
      return;
    }
    goToStep(step ?? 0);
    // Start once for each topic and way in.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId, repair, path, step, confirm]);

  useEffect(() => {
    if (!pack || recorded.current) return;
    if (!["explaining", "mcq", "ready", "repair"].includes(state.phase)) return;
    // A check is recorded when it finishes, so that its score is the real one.
    if (state.phase === "mcq" || (!record && state.phase === "explaining")) return;
    recorded.current = true;
    const checked = state.mcqResults.length > 0;
    addSession({
      classLevel: pack.classLevel,
      subject: pack.subject,
      chapter: pack.chapter,
      chapterName: pack.chapterName,
      topic: pack.topic,
      topicId: pack.id,
      kind: state.repairConcept ? "repair" : checked ? "check" : "explain",
      score: checked ? state.mcqResults.filter((item) => item.correct).length : undefined,
      total: checked ? pack.mcqs.length : undefined,
    });
  }, [pack, state, record]);

  useEffect(() => {
    if (!pack || state.phase !== "ready" || state.weakConcepts.length === 0) return;
    addWeakSpots(
      state.weakConcepts.map((concept) => {
        const item = pack.repairs.find((entry) => entry.concept === concept);
        return {
          id: `${pack.id}:${concept}`,
          topicId: pack.id,
          concept,
          title: item?.title ?? concept,
          mixup: item?.mixup ?? "This idea needs another look.",
          classLevel: pack.classLevel,
          subject: pack.subject,
          chapter: pack.chapter,
          chapterName: pack.chapterName,
          steady: false,
        };
      }),
    );
  }, [pack, state.phase, state.weakConcepts]);

  function add(...items: Omit<ChatMessage, "id">[]) {
    setMessages((current) => [...current, ...items.map((item) => ({ ...item, id: nid() }))]);
  }

  async function sendWith(
    current: TutorState,
    text: string,
    override?: Familiarity,
    repairConcept?: string | null,
    ask: Ask = "question",
  ) {
    if (!pack || busy) return;
    setBusy(true);
    const history = messages
      .filter((item) => item.role !== "system")
      .slice(-8)
      .map(({ role, text }) => ({ role, text: text.slice(0, 1500) }));
    if (text.trim()) add({ role: "student", text: text.trim() });
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          topicId: pack.id,
          state: reading
            ? { ...current, reading: reading.keys, lessonStep: current.phase === "explaining" ? reading.step : current.lessonStep }
            : { ...current, reading: undefined },
          earlierSession: hasTopicSession(pack.id),
          override: override ?? null,
          repair: repairConcept ?? null,
          ask,
          history,
          // The reading language chosen in the chapter reader.
          lang: window.localStorage.getItem("supermentor.lang") === "hi" ? "hi" : "en",
        }),
      });
      if (response.ok && response.body && response.headers.get("content-type")?.includes("ndjson")) {
        await readAnswer(response.body);
        return;
      }
      const data = (await response.json()) as TutorReply & { error?: string };
      if (!response.ok || !data.state) {
        add({ role: "mentor", text: data.error || "I could not answer just now. Try again in a moment." });
        return;
      }
      setState(data.state);
      setSuggestions(data.suggestions ?? []);
      add(...data.messages);
      const last = data.messages.at(-1)?.text ?? "";
      const concept = repairConcept ?? current.repairConcept;
      if (concept && last.includes("steadier")) markSteady(`${pack.id}:${concept}`);
    } catch {
      add({ role: "mentor", text: "I could not answer just now. Check your connection and try again." });
    } finally {
      setBusy(false);
    }
  }

  /** Shows an AI answer as it is written. */
  async function readAnswer(body: ReadableStream<Uint8Array>) {
    const id = nid();
    const reader = body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let text = "";
    let ended = false;
    const show = () =>
      setMessages((current) =>
        current.some((item) => item.id === id)
          ? current.map((item) => (item.id === id ? { ...item, text } : item))
          : [...current, { id, role: "mentor", text, ai: true }],
      );
    try {
      while (!ended) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          const event = JSON.parse(line) as { reply?: TutorReply; text?: string; done?: boolean };
          if (event.reply) {
            setState(event.reply.state);
            setSuggestions(event.reply.suggestions);
          }
          if (event.text) text += event.text;
          if (event.done) ended = true;
        }
        if (text) show();
      }
    } catch {
      // Handled below: what has arrived stays on the page.
    }
    if (!ended) add({ role: "system", text: "The answer was cut off. Ask again to get the rest." });
  }

  function goToStep(next: number) {
    if (!pack) return;
    const target = Math.max(0, Math.min(pack.beats.length - 1, next));
    setState((current) => ({
      ...current,
      phase: "explaining",
      familiarity: current.familiarity ?? "new",
      lessonStep: target,
      viz: pack.beats[target].viz,
    }));
    setSuggestions(["Why does this happen?"]);
  }

  const beat = pack?.beats[Math.min(state.lessonStep, pack.beats.length - 1)];

  const currentMcq = useMemo(() => {
    if (!pack) return null;
    if (state.phase === "mcq") return pack.mcqs[state.mcqIndex];
    if (state.phase === "repair" && state.repairChecked) {
      return pack.repairs.find((item) => item.concept === state.repairConcept)?.check ?? null;
    }
    return null;
  }, [pack, state]);

  return {
    pack,
    beat,
    state,
    messages,
    suggestions,
    busy,
    currentMcq,
    goToStep,
    /** True when the tutor can see which book pages are open. */
    onPage: Boolean(reading),
    send: (text: string) => void sendWith(state, text),
    /** A question from the page itself. It is never taken as an answer to the tutor's own quiz. */
    ask: (text: string) => void sendWith({ ...state, phase: "explaining" }, text),
    /** Explain the step that is on the board, in full. */
    explain: () => {
      if (reading) void sendWith(state, "Explain this page", undefined, null, "explain");
      else if (beat) void sendWith(state, `Explain: ${beat.title}`, undefined, null, "explain");
    },
    /** The main points of the chapter, then the exam tip. */
    summarize: () => void sendWith(state, "Summarize this chapter", undefined, null, "summarize"),
    quiz: () => {
      if (!pack) return;
      recorded.current = false;
      void sendWith(initialState(pack.id), "", "seen");
    },
  };
}

export type Tutor = ReturnType<typeof useTutor>;
