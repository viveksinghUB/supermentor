"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { chaptersFor } from "@/lib/curriculum";
import { subjectsFor } from "@/lib/subjects";
import { chapterStatus, readWork, type WorkStore } from "@/lib/progress";

export default function ProgressPage() {
  const [work, setWork] = useState<WorkStore | null>(null);

  useEffect(() => {
    setWork(readWork());
  }, []);

  if (!work) return <main className="p-8">Opening progress…</main>;

  const empty = work.sessions.length === 0 && work.tests.length === 0;
  const classLevel = work.last?.classLevel ?? work.classLevel ?? 10;
  const subject = work.last?.subject ?? subjectsFor(classLevel)[0];
  const chapters = chaptersFor(classLevel, subject);
  const weak = work.weak.filter((spot) => !spot.steady);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <p className="eyebrow">Progress</p>
      <h1 className="mt-1 text-3xl">Your chapter path</h1>
      {empty ? (
        <section className="card mt-5 p-5">
          <p>No sessions yet. Open a chapter to start.</p>
          <Link className="btn btn-primary mt-4" href="/chapters">Open a chapter</Link>
        </section>
      ) : (
        <>
          <section className="card mt-5 p-5">
            <h2 className="text-xl">Class {classLevel} {subject} chapters</h2>
            <ul className="mt-4 space-y-3">
              {chapters.map((chapter) => {
                const status = chapterStatus(chapter.classLevel, chapter.subject, chapter.number);
                return (
                  <li key={chapter.number}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span>{chapter.number}. {chapter.name}</span>
                      <span>{status.percent}%</span>
                    </div>
                    <div className="bar"><span style={{ width: `${status.percent}%` }} /></div>
                  </li>
                );
              })}
            </ul>
          </section>
          <section className="card mt-4 p-5">
            <h2 className="text-xl">Recent sessions</h2>
            <ul className="mt-3 space-y-2">
              {work.sessions.slice(0, 6).map((session) => (
                <li key={session.id} className="rounded-xl bg-[var(--cyan-wash)] p-3 text-sm">
                  Class {session.classLevel} · {session.chapterName} · {session.topic}
                  {session.score !== undefined ? ` · ${session.score}/${session.total}` : ""}
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      <section className="card mt-4 p-5">
        <h2 className="text-xl">Weak spots</h2>
        {weak.length === 0 ? (
          <p className="mt-2 text-[var(--ink-soft)]">No weak spots yet. Missed questions from a check or unit test will appear here.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {weak.map((spot) => (
              <li key={spot.id} className="rounded-xl border border-[var(--line)] p-3">
                <p className="font-semibold">{spot.title}</p>
                <p className="text-sm text-[var(--ink-soft)]">{spot.mixup}</p>
                <Link className="btn btn-outline mt-2" href={`/session?topic=${spot.topicId}&repair=${encodeURIComponent(spot.concept)}`}>
                  Revise {spot.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
