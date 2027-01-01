"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { BookCover } from "@/components/BookCover";
import { chaptersFor } from "@/lib/curriculum";
import { chapterStatus, readWork, setClassLevel } from "@/lib/progress";

function ChaptersInner() {
  const params = useSearchParams();
  const [classLevel, setClass] = useState(Number(params.get("class") || 9));
  const [subject, setSubject] = useState(params.get("subject") || (classLevel >= 11 ? "Physics" : "Science"));
  const [query, setQuery] = useState("");
  const [, setTick] = useState(0);

  useEffect(() => {
    const stored = readWork().classLevel;
    const nextClass = Number(params.get("class") || stored || 9);
    setClass(nextClass);
    setSubject(params.get("subject") || (nextClass >= 11 ? "Physics" : "Science"));
    setTick((value) => value + 1);
  }, [params]);

  const chapters = useMemo(() => chaptersFor(classLevel, subject), [classLevel, subject]);
  const visible = chapters.filter((chapter) => chapter.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <main className="page-enter picker-page">
      <section className="chapter-picker" aria-labelledby="picker-title">
        <div className="picker-head">
          <span className="picker-cover">
            <BookCover classLevel={classLevel} subject={subject} />
          </span>
          <div>
            <h1 id="picker-title">Open a chapter</h1>
            <p>
              Class {classLevel} {subject} · {chapters.length} {chapters.length === 1 ? "chapter" : "chapters"}
            </p>
          </div>
          <Link className="picker-close" href={`/shelf?class=${classLevel}`} aria-label="Back to books">
            Close
          </Link>
        </div>
        <label className="chapter-search">
          <span className="sr-only">Find a chapter</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find a chapter"
            aria-label="Find a chapter"
          />
        </label>
        <ol className="chapter-list">
          {visible.map((chapter) => {
            const status = chapterStatus(chapter.classLevel, chapter.subject, chapter.number);
            return (
              <li key={`${chapter.subject}-${chapter.number}`}>
                <Link
                  className="chapter-row"
                  href={`/chapter/${chapter.classLevel}/${encodeURIComponent(chapter.subject)}/${chapter.number}`}
                  onClick={() => setClassLevel(chapter.classLevel)}
                >
                  <span className="chapter-number">{chapter.number}</span>
                  <span>
                    <strong>{chapter.name}</strong>
                    <span className="chapter-status">{status.label}</span>
                  </span>
                  <span className="chapter-go" aria-hidden="true">›</span>
                </Link>
              </li>
            );
          })}
        </ol>
        {visible.length === 0 && <p className="picker-empty">No chapter matches that name.</p>}
      </section>
    </main>
  );
}

export default function ChaptersPage() {
  return (
    <Suspense fallback={<main className="p-8">Opening chapters…</main>}>
      <ChaptersInner />
    </Suspense>
  );
}
