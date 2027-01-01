"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { patternFor, type PaperKind } from "@/lib/questionStats";

const CLASSES = [9, 10] as const;
const PAPERS: { kind: PaperKind; label: string }[] = [
  { kind: "ten", label: "10-mark paper" },
  { kind: "full", label: "Full board paper" },
];

export default function QuestionStatsPage() {
  const [classLevel, setClassLevel] = useState<9 | 10>(9);
  const [kind, setKind] = useState<PaperKind>("full");
  const pattern = patternFor(classLevel, kind);
  const ranked = useMemo(
    () => [...pattern.topics].sort((a, b) => b.questions - a.questions || b.marks - a.marks),
    [pattern],
  );
  const top = ranked[0];
  const maxQuestions = top?.questions ?? 1;
  const questionTotal = ranked.reduce((sum, topic) => sum + topic.questions, 0);
  const markTotal = ranked.reduce((sum, topic) => sum + topic.marks, 0);

  return (
    <main className="page-enter stats-page mx-auto max-w-6xl px-4 py-8">
      <p className="eyebrow">Question stats</p>
      <h1 className="mt-1 text-3xl">Board paper patterns for revision</h1>
      <p className="stats-lead">
        These figures are board paper patterns a student can use to plan revision. They show which Class 9 and Class 10 Science topics were asked most on a 10-mark paper and on a full CBSE Science board paper.
      </p>

      <div className="stats-switch">
        <div className="stats-picks" role="group" aria-label="Class">
          {CLASSES.map((level) => (
            <button
              key={level}
              type="button"
              className={`chip ${classLevel === level ? "chip-on" : ""}`}
              onClick={() => setClassLevel(level)}
            >
              Class {level} Science
            </button>
          ))}
        </div>
        <div className="stats-picks" role="group" aria-label="Paper">
          {PAPERS.map((paper) => (
            <button
              key={paper.kind}
              type="button"
              className={`chip ${kind === paper.kind ? "chip-on" : ""}`}
              onClick={() => setKind(paper.kind)}
            >
              {paper.label}
            </button>
          ))}
        </div>
      </div>

      <section className="stats-summary">
        <article className="card p-4">
          <p className="text-sm text-[var(--ink-soft)]">Papers in this pattern</p>
          <p className="display mt-1 text-3xl">{pattern.paperCount}</p>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            Class {pattern.classLevel} · {pattern.paperLabel} · {pattern.marksEach} marks
          </p>
        </article>
        <article className="card p-4">
          <p className="text-sm text-[var(--ink-soft)]">Questions counted</p>
          <p className="display mt-1 text-3xl">{questionTotal}</p>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">{markTotal} marks across these papers</p>
        </article>
        <article className="card p-4">
          <p className="text-sm text-[var(--ink-soft)]">Asked most</p>
          <p className="display mt-1 text-2xl">{top.name}</p>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            {top.questions} questions · {top.marks} marks
          </p>
        </article>
      </section>

      <section className="card stats-overview">
        <p className="eyebrow">What to focus on</p>
        <h2>Overview for Class {pattern.classLevel}</h2>
        <p>{pattern.overview}</p>
        <ul>
          {pattern.focus.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="card stats-chart">
        <p className="eyebrow">Asked most</p>
        <h2>Topics on the {pattern.paperLabel.toLowerCase()}</h2>
        <p className="stats-figure-label">Board paper patterns a student can use to plan revision.</p>
        <ol className="stats-bars">
          {ranked.map((topic) => {
            const width = Math.max(8, Math.round((topic.questions / maxQuestions) * 100));
            return (
              <li key={topic.chapter}>
                <div className="stats-bar-head">
                  <span>
                    {topic.chapter}. {topic.name}
                  </span>
                  <span>
                    {topic.questions} questions · {topic.marks} marks
                  </span>
                </div>
                <div className="stats-bar" aria-hidden="true">
                  <span style={{ width: `${width}%` }} />
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="card stats-prepare">
        <p className="eyebrow">What to prepare</p>
        <h2>Revision for the topics asked most</h2>
        <ul>
          {ranked.slice(0, 6).map((topic) => (
            <li key={topic.chapter}>
              <div>
                <p className="stats-prepare-title">
                  {topic.chapter}. {topic.name}
                </p>
                <p>{topic.prepare}</p>
              </div>
              <Link className="btn btn-outline" href={`/chapter/${pattern.classLevel}/Science/${topic.chapter}`}>
                Open chapter
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
