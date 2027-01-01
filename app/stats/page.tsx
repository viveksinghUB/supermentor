"use client";

import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import { LineIcon } from "@/components/LineIcon";
import {
  AREAS,
  FIGURES_SOURCE,
  patternFor,
  rankTopics,
  total,
  type Measure,
  type PaperKind,
  type RankedTopic,
} from "@/lib/questionStats";

const CLASSES = [
  { id: 9, label: "Class 9" },
  { id: 10, label: "Class 10" },
] as const;
const PAPERS: { id: PaperKind; label: string }[] = [
  { id: "full", label: "Full board paper" },
  { id: "ten", label: "10-mark paper" },
];
const MEASURES: { id: Measure; label: string }[] = [
  { id: "questions", label: "By questions" },
  { id: "marks", label: "By marks" },
];
const TOP = 4;

export default function QuestionStatsPage() {
  const [classLevel, setClassLevel] = useState<9 | 10>(9);
  const [kind, setKind] = useState<PaperKind>("full");
  const [measure, setMeasure] = useState<Measure>("questions");
  const [chapter, setChapter] = useState<number | null>(null);

  const pattern = patternFor(classLevel, kind);
  const ranked = useMemo(() => rankTopics(pattern, measure), [pattern, measure]);
  const picked = ranked.find((topic) => topic.chapter === chapter) ?? ranked[0];
  const most = ranked[0][measure];
  const whole = total(ranked, measure);
  const topShare = Math.round((total(ranked.slice(0, TOP), measure) / whole) * 100);
  const shares = AREAS.map((area) => ({
    ...area,
    count: total(ranked.filter((topic) => topic.area === area.id), measure),
  })).filter((area) => area.count > 0);

  return (
    <main className="page-enter stats-page mx-auto max-w-6xl px-4 py-8">
      <p className="eyebrow">Question stats</p>
      <h1>What to revise first in Science</h1>
      <p className="stats-lead">The bigger the topic, the more it is asked. Pick one to see what to prepare.</p>
      {FIGURES_SOURCE ? (
        <p className="stats-source">
          Counted from {pattern.paperCount} papers of {pattern.marksEach} marks. Source: {FIGURES_SOURCE}.
        </p>
      ) : (
        <p className="stats-note" role="note">
          These are example figures, not counts from real board papers. Don’t use them to decide what to skip.
        </p>
      )}

      <div className="stats-switch">
        <Picks
          label="Class"
          options={CLASSES}
          value={classLevel}
          onPick={(level) => {
            setClassLevel(level);
            setChapter(null);
          }}
        />
        <Picks label="Paper" options={PAPERS} value={kind} onPick={setKind} />
        <Picks label="Count" options={MEASURES} value={measure} onPick={setMeasure} />
      </div>

      <div className="stats-grid">
        <section className="card">
          <h2>Topic cloud</h2>
          <ul className="stats-cloud">
            {biggestInTheMiddle(ranked).map((topic) => (
              <li key={topic.chapter}>
                <button
                  type="button"
                  className="stats-word"
                  data-area={topic.area}
                  style={{ "--size": Math.sqrt(topic[measure] / most).toFixed(3) } as CSSProperties}
                  aria-pressed={topic === picked}
                  aria-label={`${topic.short}, ${topic[measure]} ${measure}`}
                  title={`${topic[measure]} ${measure}`}
                  onClick={() => setChapter(topic.chapter)}
                >
                  {topic.short}
                </button>
              </li>
            ))}
          </ul>
          <ul className="stats-legend" aria-label="Colours">
            {shares.map((area) => (
              <li key={area.id} data-area={area.id}>
                <span className="stats-dot" />
                {area.name}
              </li>
            ))}
          </ul>
        </section>

        <section className="card stats-topic" aria-live="polite">
          <p className="stats-legend" data-area={picked.area}>
            <span>
              <span className="stats-dot" /> {AREAS.find((area) => area.id === picked.area)?.name} · Chapter {picked.chapter}
            </span>
          </p>
          <h2>{picked.name}</h2>
          <dl className="stats-counts">
            <div>
              <dt>questions</dt>
              <dd>{picked.questions}</dd>
            </div>
            <div>
              <dt>marks</dt>
              <dd>{picked.marks}</dd>
            </div>
          </dl>
          <h3>What to prepare</h3>
          <p>{picked.prepare}</p>
          <Link className="btn btn-primary" href={`/chapter/${classLevel}/Science/${picked.chapter}`}>
            Open chapter
          </Link>
        </section>
      </div>

      <div className="stats-grid">
        <section className="card">
          <h2>Topics in order</h2>
          <p className="stats-hint">
            Number of {measure} across {pattern.paperCount} papers
          </p>
          <ol className="stats-bars">
            {ranked.map((topic) => (
              <li key={topic.chapter}>
                <Link href={`/chapter/${classLevel}/Science/${topic.chapter}`} data-area={topic.area}>
                  <span>{topic.short}</span>
                  <span className="stats-track">
                    <i style={{ width: `${(topic[measure] / most) * 100}%` }} />
                    <b>{topic[measure]}</b>
                  </span>
                  <span className="stats-tip" aria-hidden="true">
                    {topic.questions} questions · {topic.marks} marks
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <details className="stats-table">
            <summary>Show as a table</summary>
            <table>
              <thead>
                <tr>
                  <th scope="col">Chapter</th>
                  <th scope="col">Subject</th>
                  <th scope="col">Questions</th>
                  <th scope="col">Marks</th>
                </tr>
              </thead>
              <tbody>
                {ranked.map((topic) => (
                  <tr key={topic.chapter}>
                    <th scope="row">
                      {topic.chapter}. {topic.name}
                    </th>
                    <td>{AREAS.find((area) => area.id === topic.area)?.name}</td>
                    <td>{topic.questions}</td>
                    <td>{topic.marks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </section>

        <div>
          <section className="card">
            <h2>Start with {TOP} chapters</h2>
            <p className="stats-big">{topShare}%</p>
            <p className="stats-hint">
              of all {measure} come from {TOP} of the {ranked.length} chapters
            </p>
            <div className="stats-strip is-meter" aria-hidden="true">
              <span style={{ width: `${topShare}%` }} />
            </div>
            <ul className="stats-shares">
              {ranked.slice(0, TOP).map((topic) => (
                <li key={topic.chapter} data-area={topic.area}>
                  <span className="stats-dot" />
                  {topic.short}
                </li>
              ))}
            </ul>
          </section>
          <section className="card stats-wide">
            <h2>Split by subject</h2>
            <div className="stats-strip" aria-hidden="true">
              {shares.map((area) => (
                <span key={area.id} data-area={area.id} style={{ flex: area.count }} />
              ))}
            </div>
            <ul className="stats-shares">
              {shares.map((area) => (
                <li key={area.id} data-area={area.id}>
                  <span className="stats-dot" />
                  {area.name}
                  <strong>{Math.round((area.count / whole) * 100)}%</strong>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="card stats-wide" style={{ marginTop: "0.9rem" }}>
        <h2>Revision tips</h2>
        <ul className="stats-tips">
          {pattern.focus.map((item) => (
            <li key={item}>
              <LineIcon name="tick" />
              {item}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

function Picks<T extends string | number>({
  label,
  options,
  value,
  onPick,
}: {
  label: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onPick: (id: T) => void;
}) {
  return (
    <div className="stats-picks" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className={`chip ${option.id === value ? "chip-on" : ""}`}
          aria-pressed={option.id === value}
          onClick={() => onPick(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** Puts the first topic in the middle and the last ones at the two ends. */
function biggestInTheMiddle(ranked: RankedTopic[]) {
  return ranked.reduce<RankedTopic[]>((row, topic, i) => (i % 2 ? [...row, topic] : [topic, ...row]), []);
}
