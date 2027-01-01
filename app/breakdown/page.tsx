"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import styles from "@/components/breakdown/breakdown.module.css";
import { LineIcon } from "@/components/LineIcon";
import { PROBLEM_SUBJECTS, problemsFor } from "@/lib/breakdown";
import { readSolved } from "@/lib/breakdown/solved";

export default function BreakdownPage() {
  return (
    <Suspense fallback={<main className="page">Opening…</main>}>
      <ProblemList />
    </Suspense>
  );
}

function ProblemList() {
  const router = useRouter();
  const asked = useSearchParams().get("subject");
  const subject = PROBLEM_SUBJECTS.find((item) => item === asked) ?? PROBLEM_SUBJECTS[0];
  const [solved, setSolved] = useState<string[]>([]);

  useEffect(() => setSolved(readSolved()), []);

  return (
    <main className="page page-enter">
      <h1>Problem breakdown</h1>
      <p className="lead">Pick a Class 12 problem. Solve it one part at a time, then practise two like it.</p>
      <div className={`segmented ${styles.switch}`} role="group" aria-label="Subject">
        {PROBLEM_SUBJECTS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === subject}
            onClick={() => router.replace(`/breakdown?subject=${item}`, { scroll: false })}
          >
            {item}
          </button>
        ))}
      </div>
      <ol className={styles.list}>
        {problemsFor(subject).map((problem, index) => (
          <li key={problem.id}>
            <Link className="chapter-row" href={`/breakdown/${problem.id}`}>
              <span className="chapter-number">{index + 1}</span>
              <span>
                <strong>{problem.title}</strong>
                <span className="chapter-status">
                  {problem.chapterName} · {problem.parts.length} parts
                  {solved.includes(problem.id) && <b className={styles.solved}> · Practice solved</b>}
                </span>
              </span>
              <span className="chapter-go"><LineIcon name="right" /></span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
