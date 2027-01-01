"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { BookCover } from "@/components/BookCover";
import { chaptersFor } from "@/lib/curriculum";
import { subjectsFor } from "@/lib/subjects";
import { readWork, setClassLevel } from "@/lib/progress";

function ShelfInner() {
  const params = useSearchParams();
  const [classLevel, setClass] = useState(Number(params.get("class") || 9));

  useEffect(() => {
    const stored = readWork().classLevel;
    const next = Number(params.get("class") || stored || 9);
    setClass(next);
    setClassLevel(next);
  }, [params]);

  const books = useMemo(() => {
    const subjects = subjectsFor(classLevel);
    return subjects.map((subject) => ({
      subject,
      chapters: chaptersFor(classLevel, subject).length,
    }));
  }, [classLevel]);

  return (
    <main className="page-enter shelf-page">
      <div className="shelf-head">
        <div>
          <p className="eyebrow">Class {classLevel}</p>
          <h1>Books for this class</h1>
          <p>Open a book, then choose a chapter.</p>
          {classLevel === 10 && <Link className="btn btn-outline mt-3" href="/read">Read a chapter as a book</Link>}
        </div>
        <div className="shelf-classes">
          {[9, 10, 11, 12].map((level) => (
            <Link
              key={level}
              className={`chip ${classLevel === level ? "chip-on" : ""}`}
              href={`/shelf?class=${level}`}
              onClick={() => setClassLevel(level)}
            >
              Class {level}
            </Link>
          ))}
        </div>
      </div>
      <div className="book-shelf">
        {books.map((book) => (
          <Link
            key={book.subject}
            className="book-card"
            href={`/chapters?class=${classLevel}&subject=${encodeURIComponent(book.subject)}`}
          >
            <BookCover classLevel={classLevel} subject={book.subject} />
            <span className="book-meta">
              <strong>{book.subject}</strong>
              <span>{book.chapters} {book.chapters === 1 ? "chapter" : "chapters"}</span>
            </span>
          </Link>
        ))}
      </div>
      <p className="mt-6">
        Have a chapter of your own as a PDF? <Link className="view-all" href="/courses">Make a course from it</Link>
      </p>
    </main>
  );
}

export default function ShelfPage() {
  return (
    <Suspense fallback={<main className="p-8">Opening your books…</main>}>
      <ShelfInner />
    </Suspense>
  );
}
