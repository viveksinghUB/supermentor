"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { readWork, setClassLevel } from "@/lib/progress";

const CLASSES = [9, 10, 11, 12] as const;

export default function HomePage() {
  const router = useRouter();
  const [classLevel, setClass] = useState<number | null>(null);
  const [last, setLast] = useState<ReturnType<typeof readWork>["last"]>();

  useEffect(() => {
    const work = readWork();
    if (window.localStorage.getItem("supermentor.work.v2") && work.classLevel) setClass(work.classLevel);
    setLast(work.last);
  }, []);

  function choose(level: number) {
    setClass(level);
    setClassLevel(level);
  }

  function openShelf() {
    if (!classLevel) return;
    setClassLevel(classLevel);
    router.push(`/shelf?class=${classLevel}`);
  }

  return (
    <main className="page-enter class-start">
      <p className="eyebrow">RajSchoolSuperMentor</p>
      <h1>Choose your class</h1>
      <p className="class-start-lead">The books for that class open next. Then you pick a chapter and study.</p>
      <div className="class-grid" role="list">
        {CLASSES.map((level) => (
          <button
            key={level}
            type="button"
            className={`class-card ${classLevel === level ? "is-on" : ""}`}
            onClick={() => choose(level)}
          >
            <span>Class</span>
            <strong>{level}</strong>
          </button>
        ))}
      </div>
      <button type="button" className="btn btn-primary class-continue" onClick={openShelf} disabled={!classLevel}>
        Open my books
      </button>
      <p className="class-start-note">You can choose a different class from Home at any time.</p>
      {last && (
        <p className="mt-4">
          Continue{" "}
          <Link className="underline" href={`/chapter/${last.classLevel}/${encodeURIComponent(last.subject)}/${last.chapter}`}>
            Class {last.classLevel} · {last.chapterName}
          </Link>
        </p>
      )}
    </main>
  );
}
