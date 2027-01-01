"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { chaptersFor } from "@/lib/curriculum";
import { subjectsFor } from "@/lib/subjects";
import { lastChapterTest, readWork } from "@/lib/progress";

function PractiseInner() {
  const params = useSearchParams();
  const [classLevel, setClass] = useState(Number(params.get("class") || 10));
  const [subject, setSubject] = useState(classLevel >= 11 ? "Physics" : "Science");
  const [ready, setReady] = useState(false);
  const chapters = useMemo(() => chaptersFor(classLevel, subject), [classLevel, subject]);

  useEffect(() => {
    const stored = readWork().classLevel;
    if (!params.get("class") && stored) {
      setClass(stored);
      setSubject(stored >= 11 ? "Physics" : "Science");
    }
    setReady(true);
  }, [params]);

  const scored = ready
    ? chapters.filter((chapter) => lastChapterTest(chapter.classLevel, chapter.subject, chapter.number)).length
    : 0;

  return (
    <main className="page-enter mx-auto max-w-6xl px-4 py-8">
      <p className="eyebrow">Practise</p>
      <h1 className="mt-1 text-3xl">Your practice and scores</h1>
      <p className="mt-2 text-[var(--ink-soft)]">
        Classes 9 and 10 use 10 questions. A score appears only after you submit that chapter test. Nothing here is a made-up mark.
      </p>
      {ready && (
        <p className="mt-2 text-sm">
          {scored === 0
            ? "No unit-test score yet for this class."
            : `${scored} chapter${scored === 1 ? "" : "s"} ${scored === 1 ? "has" : "have"} a score from your own test.`}
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {[9, 10, 11, 12].map((level) => (
          <button
            key={level}
            type="button"
            className={`chip ${classLevel === level ? "chip-on" : ""}`}
            onClick={() => {
              setClass(level);
              setSubject(level >= 11 ? "Physics" : "Science");
            }}
          >
            Class {level}
          </button>
        ))}
      </div>
      {subjectsFor(classLevel).length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {subjectsFor(classLevel).map((item) => (
            <button key={item} type="button" className={`chip ${subject === item ? "chip-on" : ""}`} onClick={() => setSubject(item)}>
              {item}
            </button>
          ))}
        </div>
      )}
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {chapters.map((chapter) => (
          <article key={`${chapter.subject}-${chapter.number}`} className="card p-4">
            <p className="text-sm text-[var(--ink-soft)]">Chapter {chapter.number}</p>
            <h2 className="text-lg">{chapter.name}</h2>
            {ready && classLevel <= 10 && (
              <p className="mt-1 text-sm">
                {(() => {
                  const last = lastChapterTest(chapter.classLevel, chapter.subject, chapter.number);
                  return last ? `Your last score: ${last.score}/${last.total}` : "No score yet";
                })()}
              </p>
            )}
            {classLevel <= 10 ? (
              <Link className="btn btn-primary mt-3" href={`/practise/${chapter.classLevel}/${encodeURIComponent(chapter.subject)}/${chapter.number}`}>
                Start 10 questions
              </Link>
            ) : (
              <Link className="btn btn-primary mt-3" href={`/session?topic=${chapter.topicId.replace(/-open$/, "")}&path=seen`}>
                Start 5-question check
              </Link>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}

export default function PractisePage() {
  return (
    <Suspense fallback={<main className="p-8">Opening practise…</main>}>
      <PractiseInner />
    </Suspense>
  );
}
