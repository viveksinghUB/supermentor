"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Rich } from "@/components/chapter/Rich";
import { LineIcon } from "@/components/LineIcon";
import { problemsFor } from "@/lib/breakdown";
import type { Place } from "@/lib/breakdown/ask";
import { markSolved } from "@/lib/breakdown/solved";
import type { Problem } from "@/lib/breakdown/types";
import styles from "./breakdown.module.css";
import { PracticeCard } from "./PracticeCard";
import { ProblemTutorPanel } from "./ProblemTutorPanel";
import { useProblemTutor } from "./useProblemTutor";
import { WorkLines } from "./WorkLines";

export function ProblemView({ problem }: { problem: Problem }) {
  const tutor = useProblemTutor(problem.id);
  const [shown, setShown] = useState(0);
  const [finer, setFiner] = useState<number[]>([]);
  const [place, setPlace] = useState<Place>({ part: 0, practice: null });
  const [sheet, setSheet] = useState(false);
  const newest = useRef<HTMLLIElement>(null);
  const moved = useRef(false);
  const total = problem.parts.length;
  const done = shown === total;
  const list = problemsFor(problem.subject);
  const next = list[list.findIndex((item) => item.id === problem.id) + 1];

  // Bring a part into view when the student opens it, and move the keyboard focus there.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    newest.current?.focus({ preventScroll: true });
    newest.current?.scrollIntoView({ block: "nearest" });
  }, [shown]);

  function open(count: number, part: number) {
    moved.current = true;
    setShown(count);
    setPlace({ part, practice: null });
  }

  return (
    <div className={styles.layout}>
      <main className={`page page-enter ${styles.main}`}>
        <header className="page-bar">
          <Link className="round-btn" href={`/breakdown?subject=${problem.subject}`} aria-label="Back to all problems">
            <LineIcon name="back" />
          </Link>
          <div>
            <h1>{problem.title}</h1>
            <p>Class 12 {problem.subject} · Chapter {problem.chapter}, {problem.chapterName}</p>
          </div>
        </header>

        <section className={`card ${styles.problem}`} aria-label="The problem">
          <p className={styles.question}><Rich>{problem.question}</Rich></p>
          <dl>
            <div>
              <dt>Given</dt>
              {problem.given.map((item) => <dd key={item}><Rich>{item}</Rich></dd>)}
            </div>
            <div>
              <dt>Find</dt>
              <dd><Rich>{problem.find}</Rich></dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="parts-title">
          <div className={styles.partsHead}>
            <h2 id="parts-title">{total} parts to the solution</h2>
            {!done && <button type="button" className="text-btn" onClick={() => open(total, shown)}>Show all parts</button>}
          </div>
          <ol className={styles.parts}>
            {problem.parts.map((part, index) => {
              if (index >= shown) {
                return (
                  <li key={part.title} className={styles.locked}>
                    <b>{index + 1}</b>
                    {part.title}
                  </li>
                );
              }
              const open = finer.includes(index);
              return (
                <li
                  key={part.title}
                  ref={index === place.part ? newest : undefined}
                  tabIndex={-1}
                  className={`card ${styles.part}`}
                  onClickCapture={() => setPlace({ part: index, practice: null })}
                >
                  <h3><b>{index + 1}</b>{part.title}</h3>
                  <WorkLines lines={part.work} />
                  <p className={styles.why}><strong>Why:</strong> <Rich>{part.why}</Rich></p>
                  {open && (
                    <ol className={styles.smaller}>
                      {part.smaller.map((move) => <li key={move}><Rich>{move}</Rich></li>)}
                    </ol>
                  )}
                  <div className={styles.actions}>
                    <button
                      type="button"
                      className={`chip ${open ? "chip-on" : ""}`}
                      aria-expanded={open}
                      onClick={() => setFiner((now) => (open ? now.filter((item) => item !== index) : [...now, index]))}
                    >
                      {open ? "Hide smaller steps" : "Break into smaller steps"}
                    </button>
                    <button
                      type="button"
                      className="chip"
                      disabled={tutor.busy}
                      onClick={() => {
                        setSheet(true);
                        void tutor.send("part", { part: index, practice: null }, `Explain part ${index + 1}: ${part.title}`);
                      }}
                    >
                      Explain this part
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
          {done ? (
            <p className={styles.answer}><strong>Answer</strong><span><Rich>{problem.answer}</Rich></span></p>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => open(shown + 1, shown)}>
              {shown === 0 ? "Start with part 1" : `Show part ${shown + 1}`}
            </button>
          )}
        </section>

        <section aria-labelledby="practice-title">
          <h2 id="practice-title" className="section-title">Practise similar problems</h2>
          <p className="lead">Solve each one on paper first, then pick your answer.</p>
          <div className={styles.parts}>
            {problem.practice.map((item, index) => (
              <PracticeCard
                key={item.question}
                item={item}
                number={index + 1}
                onUse={() => setPlace((now) => (now.practice === index ? now : { ...now, practice: index }))}
                onSolved={() => markSolved(problem.id)}
              />
            ))}
          </div>
        </section>

        <Link className="btn btn-outline" href={next ? `/breakdown/${next.id}` : `/breakdown?subject=${problem.subject}`}>
          {next ? `Next problem: ${next.title}` : "Back to all problems"}
        </Link>
      </main>

      <div className={`${styles.side} ${sheet ? styles.isOpen : ""}`}>
        <ProblemTutorPanel tutor={tutor} subject={problem.subject} place={place} onClose={() => setSheet(false)} />
      </div>
      {!sheet && (
        <button type="button" className={`btn btn-primary ${styles.opener}`} onClick={() => setSheet(true)}>
          <LineIcon name="bulb" /> Ask your tutor
        </button>
      )}
    </div>
  );
}
