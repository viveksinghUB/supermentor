"use client";

import Link from "next/link";
import { FormEvent, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CellLessonBoard } from "@/components/CellLessonBoard";
import { SketchPad } from "@/components/SketchPad";
import { companionStage, VizPane } from "@/components/VizPane";
import { findChapter, chaptersFor } from "@/lib/curriculum";
import { notesForBeat } from "@/lib/notes";
import { decideFamiliarity } from "@/lib/decision";
import { getPack } from "@/lib/packs";
import {
  addSession,
  addWeakSpots,
  hasTopicSession,
  markSteady,
} from "@/lib/progress";
import { initialState } from "@/lib/tutor";
import type { ChatMessage, Familiarity, TopicPack, TutorReply, TutorState } from "@/lib/types";

function nid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function SessionInner() {
  const params = useSearchParams();
  const topicId = params.get("topic") || "c10-05";
  const repair = params.get("repair");
  const forced = params.get("path");
  const pack = getPack(topicId);

  const [state, setState] = useState<TutorState>(() => initialState(topicId));
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const recorded = useRef(false);
  const booted = useRef("");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pack) return;
    const bootKey = `${topicId}|${repair ?? ""}|${forced ?? ""}`;
    if (booted.current === bootKey) return;
    booted.current = bootKey;
    recorded.current = false;
    const earlier = hasTopicSession(pack.id);
    const base = initialState(pack.id);
    if (repair) {
      setState(base);
      setMessages([]);
      void sendWith(base, "", undefined, repair);
      return;
    }
    if (forced === "seen" || forced === "new" || pack.classLevel === 9) {
      setState(base);
      setMessages([]);
      void sendWith(base, "", forced === "seen" ? "seen" : "new");
      return;
    }
    const decision = decideFamiliarity({
      topic: pack.topic,
      stated: null,
      earlierSession: earlier,
    });
    setState({
      ...base,
      phase: "confirm-path",
      familiarity: decision.familiarity,
      decision,
      viz: pack.beats[0].viz,
    });
    setMessages([
      {
        id: nid(),
        role: "mentor",
        text: `Class ${pack.classLevel} ${pack.subject}, Chapter ${pack.chapter}: ${pack.chapterName}. Topic: ${pack.topic}. Ask a question, or confirm how to start.`,
      },
      { id: nid(), role: "system", text: decision.explanation },
    ]);
    setSuggestions(
      decision.familiarity === "new"
        ? ["Yes, I am new", "I have seen this"]
        : ["Yes, check what I remember", "I am new to this"],
    );
    // Start once per topic.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId, repair, forced]);

  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
  }, [messages, state.phase]);

  useEffect(() => {
    if (!pack || recorded.current) return;
    if (state.phase === "explaining" || state.phase === "mcq" || state.phase === "ready" || state.phase === "repair") {
      recorded.current = true;
      const score = state.mcqResults.filter((item) => item.correct).length;
      addSession({
        classLevel: pack.classLevel,
        subject: pack.subject,
        chapter: pack.chapter,
        chapterName: pack.chapterName,
        topic: pack.topic,
        topicId: pack.id,
        kind: state.phase === "repair" ? "repair" : state.familiarity === "seen" ? "check" : "explain",
        score: state.familiarity === "seen" ? score : undefined,
        total: state.familiarity === "seen" ? pack.mcqs.length : undefined,
      });
    }
  }, [pack, state]);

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

  async function sendWith(
    current: TutorState,
    text: string,
    override?: Familiarity,
    repairConcept?: string | null,
  ) {
    if (!pack || busy) return;
    setBusy(true);
    if (text.trim()) {
      setMessages((items) => [...items, { id: nid(), role: "student", text: text.trim() }]);
    }
    setInput("");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          topicId: pack.id,
          state: current,
          earlierSession: hasTopicSession(pack.id),
          override: override ?? null,
          repair: repairConcept ?? null,
        }),
      });
      const data = (await response.json()) as TutorReply & { error?: string };
      if (!response.ok || !data.state) {
        setMessages((items) => [
          ...items,
          { id: nid(), role: "mentor", text: data.error || "I could not answer just now. Try again in a moment." },
        ]);
        return;
      }
      setState(data.state);
      setSuggestions(data.suggestions ?? []);
      setMessages((items) => [...items, ...data.messages.map((message) => ({ ...message, id: nid() }))]);
      const last = data.messages.at(-1)?.text ?? "";
      if (repairConcept && last.includes("steadier")) markSteady(`${pack.id}:${repairConcept}`);
    } finally {
      setBusy(false);
    }
  }

  function send(text: string, override?: Familiarity) {
    void sendWith(state, text, override, null);
  }

  function goToStep(step: number) {
    if (!pack) return;
    const next = Math.max(0, Math.min(pack.beats.length - 1, step));
    setState((current) => ({
      ...current,
      phase: "explaining",
      familiarity: current.familiarity ?? "new",
      lessonStep: next,
      viz: pack.beats[next].viz,
    }));
    setSuggestions(next < pack.beats.length - 1 ? ["Next"] : ["Why does this happen?"]);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    send(input);
  }

  const currentMcq = useMemo(() => {
    if (!pack) return null;
    if (state.phase === "mcq") return pack.mcqs[state.mcqIndex];
    if (state.phase === "repair" && state.repairChecked) {
      return pack.repairs.find((item) => item.concept === state.repairConcept)?.check ?? null;
    }
    return null;
  }, [pack, state]);

  if (!pack) {
    return <main className="mx-auto max-w-3xl px-4 py-8">Choose a chapter from Chapters to start.</main>;
  }

  const currentBeat = pack.beats[Math.min(state.lessonStep, pack.beats.length - 1)];
  const notes = notesForBeat(currentBeat, pack.topic);
  const extraStage = companionStage(pack.vizKind, state.viz, pack.id);
  const lastStudentIndex = messages.map((message) => message.role).lastIndexOf("student");
  const lastStudent = lastStudentIndex >= 0 ? messages[lastStudentIndex] : undefined;
  const lastAnswer =
    lastStudentIndex >= 0
      ? messages.slice(lastStudentIndex + 1).find((message) => message.role === "mentor")
      : undefined;
  const showAnswer = Boolean(lastStudent && lastAnswer);
  const class9 = pack.classLevel === 9;
  const chapter = findChapter(pack.classLevel, pack.subject, pack.chapter);
  const siblings = chaptersFor(pack.classLevel, pack.subject);
  const previous = siblings.find((item) => item.number === pack.chapter - 1);
  const nextChapter = siblings.find((item) => item.number === pack.chapter + 1);

  if (pack.id === "c9-02") {
    return (
      <main className="page-enter mx-auto max-w-6xl px-4 py-6">
        <p className="crumb">
          <Link href={`/shelf?class=${pack.classLevel}`}>Class {pack.classLevel}</Link>
          <span> · </span>
          <Link href={`/chapters?class=${pack.classLevel}&subject=${encodeURIComponent(pack.subject)}`}>{pack.subject}</Link>
          <span> · Chapter {pack.chapter}</span>
        </p>
        <CellLessonBoard
          pack={pack}
          lessonStep={state.lessonStep}
          focusHint={showAnswer ? state.viz : null}
          onStep={goToStep}
          input={input}
          setInput={setInput}
          onAsk={onSubmit}
          busy={busy}
          question={showAnswer ? lastStudent?.text : undefined}
          answer={showAnswer ? lastAnswer?.text : undefined}
        />
        <p className="mt-4">
          <Link className="btn btn-outline" href={`/marking/9/Science/${pack.chapter}`}>
            How this answer earns marks
          </Link>
        </p>
      </main>
    );
  }

  return (
    <main className="page-enter mx-auto max-w-6xl px-4 py-8">
      <p className="crumb">
        <Link href={`/shelf?class=${pack.classLevel}`}>Class {pack.classLevel}</Link>
        <span> · </span>
        <Link href={`/chapters?class=${pack.classLevel}&subject=${encodeURIComponent(pack.subject)}`}>{pack.subject}</Link>
        <span> · Chapter {pack.chapter}</span>
      </p>
      <div className="study-head">
        <div>
          <p className="eyebrow">Notes</p>
          <h1 className="mt-1 text-4xl">Chapter {pack.chapter}: {pack.chapterName}</h1>
          <p className="mt-2 max-w-3xl text-[var(--ink-soft)]">
            {pack.topic}. Short notes on the left, the labelled picture beside them.
            {class9 ? " The sketch draws the same idea one step at a time." : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary" onClick={() => send("I am new to this", "new")}>
            Teach from the start
          </button>
          <button type="button" className="btn btn-outline" onClick={() => send("I have seen this", "seen")}>
            Check with questions
          </button>
        </div>
      </div>

      {class9 && (
        <nav className="step-rail" aria-label="Lesson steps">
          {pack.beats.map((beat, index) => (
            <button
              key={beat.title}
              type="button"
              className={`chip ${index === state.lessonStep ? "chip-on" : ""}`}
              onClick={() => goToStep(index)}
            >
              {index + 1}. {beat.title}
            </button>
          ))}
        </nav>
      )}

      <div className="notes-board">
        <section className="notes-side" id="lesson-notes">
          <p className="eyebrow">Lesson notes</p>
          <h2 className="notes-title">{notes.title}</h2>
          <ul className="note-list">
            {notes.bullets.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {notes.example && <p className="note-example">e.g. {notes.example}</p>}

          {state.phase === "confirm-path" && (
            <p className="mt-4 text-sm text-[var(--ink-soft)]">
              {state.decision?.explanation ?? "A first visit starts with these notes. A later visit starts with a short check."}
            </p>
          )}

          {currentMcq && (
            <div className="mt-4">
              <McqCard pack={pack} prompt={currentMcq.prompt} options={currentMcq.options} onPick={(letter) => send(letter)} />
            </div>
          )}

          {showAnswer && (
            <div className="answer-note" ref={scroller}>
              <p className="eyebrow">Your question</p>
              <p className="mt-1 text-[var(--ink-soft)]">{lastStudent?.text}</p>
              <p className="lesson-note mt-3">{lastAnswer?.text}</p>
            </div>
          )}

          <div className="mt-5">
            <div className="mb-3 flex flex-wrap gap-2">
              {class9 && (
                <>
                  <button type="button" className="chip" onClick={() => goToStep(state.lessonStep - 1)} disabled={state.lessonStep === 0}>
                    Previous step
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => goToStep(state.lessonStep + 1)}
                    disabled={state.lessonStep >= pack.beats.length - 1}
                  >
                    Next step
                  </button>
                </>
              )}
              {suggestions
                .filter((suggestion) => !/practise/i.test(suggestion) && !(class9 && suggestion === "Next"))
                .map((suggestion) => (
                <button key={suggestion} type="button" className="chip" onClick={() => send(suggestion)}>
                  {suggestion}
                </button>
              ))}
              {!class9 && state.phase === "explaining" && !suggestions.includes("Next") && (
                <button type="button" className="chip" onClick={() => send("Next")}>
                  Next notes
                </button>
              )}
              {(state.phase === "ready" || state.phase === "explaining") && pack.classLevel <= 10 && (
                <Link className="btn btn-outline" href={`/practise/${pack.classLevel}/${encodeURIComponent(pack.subject)}/${pack.chapter}`}>
                  Practise unit test
                </Link>
              )}
            </div>
            <form onSubmit={onSubmit} className="flex gap-2">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                className="flex-1 rounded-lg border border-[var(--line)] bg-white px-3 py-2"
                aria-label="Ask a question"
                placeholder="Ask why a number, term, or step is true"
              />
              <button type="submit" className="btn btn-primary" disabled={busy}>Ask</button>
            </form>
          </div>
        </section>

        <aside className="diagram-side" id="lesson-diagram">
          <VizPane kind={pack.vizKind} stage={state.viz} title={pack.topic} topicId={pack.id} />
          {extraStage && !class9 && (
            <VizPane
              kind={pack.vizKind}
              stage={extraStage === "litmus" ? state.viz : extraStage}
              title={pack.topic}
              topicId={pack.id}
              compact
              companion
            />
          )}
          {class9 && <SketchPad topicId={pack.id} lessonStep={state.lessonStep} />}
          <section className="card p-4" id="lesson-revision">
            <p className="eyebrow">Quick revision</p>
            <ol className="points">
              {pack.beats.map((beat, index) => (
                <li key={beat.title} className={index === state.lessonStep ? "is-current" : ""}>
                  {index + 1}. {beat.title}
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm">{pack.examTip}</p>
            {class9 && chapter && (
              <div className="mt-3 flex flex-wrap gap-2">
                <Link className="btn btn-outline" href={`/marking/9/Science/${pack.chapter}`}>
                  How this answer earns marks
                </Link>
                {previous && (
                  <Link className="btn btn-outline" href={`/session?topic=${previous.topicId}&path=new`}>
                    Previous chapter
                  </Link>
                )}
                {nextChapter && (
                  <Link className="btn btn-outline" href={`/session?topic=${nextChapter.topicId}&path=new`}>
                    Next chapter
                  </Link>
                )}
              </div>
            )}
          </section>
        </aside>
      </div>
    </main>
  );
}

function McqCard({
  prompt,
  options,
  onPick,
}: {
  pack: TopicPack;
  prompt: string;
  options: string[];
  onPick: (letter: string) => void;
}) {
  return (
    <div className="mb-4 rounded-lg border border-[var(--line)] bg-white p-3">
      <p className="text-sm font-semibold">{prompt}</p>
      <div className="mt-3 grid gap-2">
        {options.map((option, index) => (
          <button
            key={option}
            type="button"
            className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-left text-sm"
            onClick={() => onPick(String.fromCharCode(65 + index))}
          >
            {String.fromCharCode(65 + index)}. {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SessionPage() {
  return (
    <Suspense fallback={<main className="p-8">Opening the session…</main>}>
      <SessionInner />
    </Suspense>
  );
}
