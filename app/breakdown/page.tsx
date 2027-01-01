"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AddProblem } from "@/components/breakdown/AddProblem";
import styles from "@/components/breakdown/breakdown.module.css";
import { LineIcon } from "@/components/LineIcon";
import { PROBLEM_SUBJECTS, problemsFor } from "@/lib/breakdown";
import { readMine, removeMine } from "@/lib/breakdown/mine";
import { readSolved } from "@/lib/breakdown/solved";
import type { Problem } from "@/lib/breakdown/types";

const TABS = [...PROBLEM_SUBJECTS, "mine"] as const;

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
  const subject = TABS.find((item) => item === asked) ?? TABS[0];
  const [solved, setSolved] = useState<string[]>([]);

  const [mine, setMine] = useState<Problem[]>([]);
  const problems = subject === "mine" ? mine : problemsFor(subject);

  useEffect(() => {
    setSolved(readSolved());
    setMine(readMine());
  }, []);

  return (
    <main className="page page-enter">
      <h1>Problem breakdown</h1>
      <p className="lead">Solve a hard problem one part at a time, then practise more like it.</p>
      <AddProblem />
      <div className={`segmented ${styles.switch}`} role="group" aria-label="Problems">
        {TABS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === subject}
            onClick={() => router.replace(`/breakdown?subject=${item}`, { scroll: false })}
          >
            {item === "mine" ? "My problems" : item}
          </button>
        ))}
      </div>
      {subject === "mine" && mine.length === 0 && (
        <p className="lead">Problems you add are kept here, in this browser.</p>
      )}
      <ol className={styles.list}>
        {problems.map((problem, index) => (
          <li key={problem.id} className={problem.own ? styles.ownRow : undefined}>
            <Link className="chapter-row" href={problem.own ? `/breakdown/mine?id=${problem.id}` : `/breakdown/${problem.id}`}>
              <span className="chapter-number">{index + 1}</span>
              <span>
                <strong>{problem.title}</strong>
                <span className="chapter-status">
                  {problem.chapterName} · {problem.parts.length} parts{problem.own && " · Made by AI"}
                  {solved.includes(problem.id) && <b className={styles.solved}> · Practice solved</b>}
                </span>
              </span>
              <span className="chapter-go"><LineIcon name="right" /></span>
            </Link>
            {problem.own && (
              <button
                type="button"
                className="icon-btn"
                aria-label={`Remove ${problem.title}`}
                onClick={() => {
                  removeMine(problem.id);
                  setMine(readMine());
                }}
              >
                <LineIcon name="close" />
              </button>
            )}
          </li>
        ))}
      </ol>
    </main>
  );
}
