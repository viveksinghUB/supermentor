"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readWork, weekSessionCount, type WorkStore } from "@/lib/progress";

export default function ResultsPage() {
  const [work, setWork] = useState<WorkStore | null>(null);

  useEffect(() => {
    setWork(readWork());
  }, []);

  if (!work) return <main className="p-8">Opening results…</main>;

  const checks = work.sessions.filter((session) => session.score !== undefined && session.total);
  const scores = [
    ...work.tests.map((test) => ({ score: test.score, total: test.total, chapter: test.chapterName, topicId: test.topicId })),
    ...checks.map((session) => ({ score: session.score ?? 0, total: session.total ?? 1, chapter: session.chapterName, topicId: session.topicId })),
  ];

  if (scores.length === 0) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-8">
        <p className="eyebrow">Results</p>
        <h1 className="mt-1 text-3xl">Scores from your work</h1>
        <section className="card mt-5 p-5">
          <p>No sessions yet. Open a chapter to start.</p>
          <Link className="btn btn-primary mt-4" href="/chapters">Open a chapter</Link>
        </section>
      </main>
    );
  }

  const latest = work.tests[0];
  const average = Math.round(
    (scores.reduce((sum, item) => sum + item.score / item.total, 0) / scores.length) * 100,
  );
  const accuracy = average;
  const byChapter = new Map<string, { score: number; total: number }>();
  for (const item of scores) {
    const current = byChapter.get(item.chapter) ?? { score: 0, total: 0 };
    current.score += item.score;
    current.total += item.total;
    byChapter.set(item.chapter, current);
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <p className="eyebrow">Results</p>
      <h1 className="mt-1 text-3xl">Scores from your work</h1>
      <section className="mt-5 grid gap-3 md:grid-cols-4">
        <article className="card p-4">
          <p className="text-sm text-[var(--ink-soft)]">Latest unit-test score</p>
          <p className="display mt-1 text-3xl">{latest ? `${latest.score}/${latest.total}` : "—"}</p>
        </article>
        <article className="card p-4">
          <p className="text-sm text-[var(--ink-soft)]">Average score</p>
          <p className="display mt-1 text-3xl">{average}%</p>
        </article>
        <article className="card p-4">
          <p className="text-sm text-[var(--ink-soft)]">Accuracy</p>
          <p className="display mt-1 text-3xl">{accuracy}%</p>
        </article>
        <article className="card p-4">
          <p className="text-sm text-[var(--ink-soft)]">Sessions this week</p>
          <p className="display mt-1 text-3xl">{weekSessionCount()}</p>
        </article>
      </section>
      <section className="card mt-4 p-5">
        <h2 className="text-xl">Scores by chapter</h2>
        <ul className="mt-4 space-y-3">
          {[...byChapter.entries()].map(([chapter, value]) => {
            const percent = Math.round((value.score / value.total) * 100);
            return (
              <li key={chapter}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{chapter}</span>
                  <span>{percent}%</span>
                </div>
                <div className="bar"><span style={{ width: `${percent}%` }} /></div>
              </li>
            );
          })}
        </ul>
      </section>
      {latest && (
        <p className="mt-4">
          <Link href={`/practise/${latest.classLevel}/${encodeURIComponent(latest.subject)}/${latest.chapter}`}>Open the latest chapter test</Link>
        </p>
      )}
    </main>
  );
}
