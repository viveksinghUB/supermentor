"use client";

import Link from "next/link";
import { chaptersFor } from "@/lib/curriculum";
import { schemeFor } from "@/lib/marking";

export default function MarkingIndexPage() {
  const chapters = chaptersFor(9, "Science");

  return (
    <main className="page-enter mx-auto max-w-6xl px-4 py-8">
      <p className="eyebrow">Class 9 Science</p>
      <h1 className="mt-1 text-3xl">How a written answer earns marks</h1>
      <p className="mt-2 max-w-2xl text-[var(--ink-soft)]">
        Open a chapter, write the answer in your own words, then reveal the mark steps one at a time. This page shows the marking points. It does not invent a score.
      </p>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {chapters.map((chapter) => {
          const scheme = schemeFor(chapter.topicId);
          return (
            <article key={chapter.number} className="card p-4">
              <p className="text-sm text-[var(--ink-soft)]">Chapter {chapter.number}</p>
              <h2 className="text-lg">{chapter.name}</h2>
              <p className="mt-1 text-sm">{scheme ? `${scheme.questions.length} worked answers` : "Marking steps are not ready for this chapter."}</p>
              <Link className="btn btn-primary mt-3" href={`/marking/9/Science/${chapter.number}`}>
                Open the marking steps
              </Link>
            </article>
          );
        })}
      </div>
    </main>
  );
}
