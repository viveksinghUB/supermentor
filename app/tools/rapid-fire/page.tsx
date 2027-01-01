"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ToolPage } from "@/components/tools/ToolPage";
import { quickQuestionsFor } from "@/lib/deck";
import { addWeakSpots } from "@/lib/progress";
import type { McqItem, TopicPack } from "@/lib/types";

const SECONDS = 60;
const FEEDBACK_MS = 900;

export default function RapidFirePage() {
  return (
    <ToolPage tool="rapid" title="Rapid Fire">
      {(pack) => <Round key={pack.id} pack={pack} />}
    </ToolPage>
  );
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function Round({ pack }: { pack: TopicPack }) {
  const all = useMemo(() => quickQuestionsFor(pack), [pack]);
  const [questions, setQuestions] = useState<McqItem[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<McqItem[]>([]);
  const [left, setLeft] = useState(SECONDS);
  const [phase, setPhase] = useState<"ready" | "playing" | "over">("ready");
  const saved = useRef(false);
  const question = questions[index];

  function start() {
    setQuestions(shuffle(all));
    setIndex(0);
    setPicked(null);
    setScore(0);
    setMissed([]);
    setLeft(SECONDS);
    saved.current = false;
    setPhase("playing");
  }

  useEffect(() => {
    if (phase !== "playing") return;
    const end = Date.now() + SECONDS * 1000;
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining === 0) setPhase("over");
    }, 200);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (picked === null || phase !== "playing") return;
    const next = window.setTimeout(() => {
      setPicked(null);
      if (index + 1 < questions.length) setIndex(index + 1);
      else setPhase("over");
    }, FEEDBACK_MS);
    return () => window.clearTimeout(next);
  }, [picked, phase, index, questions.length]);

  useEffect(() => {
    if (phase !== "over" || saved.current) return;
    saved.current = true;
    addWeakSpots(
      [...new Set(missed.map((item) => item.concept))].map((concept) => {
        const repair = pack.repairs.find((item) => item.concept === concept);
        return {
          id: `${pack.id}:${concept}`,
          topicId: pack.id,
          concept,
          title: repair?.title ?? concept,
          mixup: repair?.mixup ?? missed.find((item) => item.concept === concept)?.why ?? "",
          classLevel: pack.classLevel,
          subject: pack.subject,
          chapter: pack.chapter,
          chapterName: pack.chapterName,
          steady: false,
        };
      }),
    );
  }, [phase, missed, pack]);

  function pick(option: number) {
    if (picked !== null) return;
    setPicked(option);
    if (option === question.answerIndex) setScore((value) => value + 1);
    else setMissed((items) => [...items, question]);
  }

  if (phase === "ready") {
    return (
      <section className="card panel mt-5">
        <h2>{SECONDS} seconds on the clock</h2>
        <p className="muted">
          Answer as many of the {all.length} questions as you can. Ideas you miss go to your weak spots, so you can repair them later.
        </p>
        <button type="button" className="btn btn-primary mt-4" onClick={start}>Start the clock</button>
      </section>
    );
  }

  if (phase === "over") {
    const answered = score + missed.length;
    return (
      <section className="card panel mt-5">
        <h2>
          {score} right out of {answered}
        </h2>
        <p className="muted">
          {answered === 0 ? "No answers this time. Have another go." : missed.length === 0 ? "No misses. That was sharp." : "Here is what to look at again."}
        </p>
        {missed.length > 0 && (
          <ul className="missed">
            {missed.map((item) => (
              <li key={item.id}>
                <strong>{item.prompt}</strong>
                <span>{item.options[item.answerIndex]}</span>
                <p className="muted">{item.why}</p>
              </li>
            ))}
          </ul>
        )}
        <button type="button" className="btn btn-primary mt-4" onClick={start}>Play again</button>
      </section>
    );
  }

  return (
    <section className="card panel mt-5">
      <div className="rapid-head">
        <b>{left}s</b>
        <div className={`bar ${left <= 10 ? "is-low" : ""}`}>
          <span style={{ width: `${(left / SECONDS) * 100}%` }} />
        </div>
        <span>{score} right</span>
      </div>
      <h2>{question.prompt}</h2>
      <div className="option-list">
        {question.options.map((option, optionIndex) => {
          const state =
            picked === null ? "" : optionIndex === question.answerIndex ? "is-right" : optionIndex === picked ? "is-wrong" : "is-dim";
          return (
            <button key={option} type="button" className={`option ${state}`} disabled={picked !== null} onClick={() => pick(optionIndex)}>
              <b>{String.fromCharCode(65 + optionIndex)}</b>
              {option}
            </button>
          );
        })}
      </div>
    </section>
  );
}
