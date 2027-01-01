"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ProblemView } from "@/components/breakdown/ProblemView";
import { readMine } from "@/lib/breakdown/mine";
import type { Problem } from "@/lib/breakdown/types";

export default function MyProblemPage() {
  return (
    <Suspense fallback={<main className="page">Opening…</main>}>
      <MyProblem />
    </Suspense>
  );
}

function MyProblem() {
  const id = useSearchParams().get("id");
  const [problem, setProblem] = useState<Problem | null>();

  useEffect(() => setProblem(readMine().find((item) => item.id === id) ?? null), [id]);

  if (problem === undefined) return <main className="page">Opening…</main>;
  if (problem) return <ProblemView key={problem.id} problem={problem} />;
  return (
    <main className="page">
      <h1>This problem isn&apos;t here</h1>
      <p className="lead">The problems you add are kept only in the browser you added them in.</p>
      <Link className="btn btn-primary mt-4" href="/breakdown">Open Problem breakdown</Link>
    </main>
  );
}
