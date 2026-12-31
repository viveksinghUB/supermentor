"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getPack } from "@/lib/packs";

type Result = {
  packId: string;
  score: number;
  total: number;
  missed: { prompt: string; concept: string; given: string; answer: string; why: string }[];
  tip: string;
  classLevel: number;
  subject: string;
  chapter: number;
  chapterName: string;
};

function conceptTitle(packId: string, concept: string) {
  const pack = getPack(packId);
  const repair = pack?.repairs.find((item) => item.concept === concept);
  if (repair?.title) return repair.title;
  return concept.replace(/-/g, " ");
}

export default function ResultPage() {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("supermentor.lastTest");
    if (raw) setResult(JSON.parse(raw) as Result);
  }, []);

  if (!result) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-8">
        <p>No unit test result is open. <Link href="/practise">Choose a chapter</Link>.</p>
      </main>
    );
  }

  const missedCount = result.total - result.score;
  const concepts = [...new Set(result.missed.map((item) => item.concept))].slice(0, 3);

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <p className="eyebrow">Unit test result</p>
      <h1 className="mt-1 text-4xl">{result.score} of {result.total}</h1>
      <p className="mt-2">
        {missedCount === 0
          ? "All ten ideas held. You can still ask a follow-up or return to the chapter."
          : `${result.score} of ${result.total}. ${missedCount === 1 ? "One idea" : `${missedCount} ideas`} to revise.`}
      </p>
      <p className="mt-1 text-[var(--ink-soft)]">{Math.round((result.score / result.total) * 100)}%</p>

      <section className="mt-5 space-y-3">
        {result.missed.map((item) => (
          <article key={item.prompt} className="card p-4">
            <p className="eyebrow">{conceptTitle(result.packId, item.concept)}</p>
            <p className="mt-1 font-semibold">{item.prompt}</p>
            <p className="mt-2 text-sm">Your answer: {item.given}</p>
            <p className="text-sm">Correct answer: {item.answer}</p>
            <p className="mt-2 text-sm">{item.why}</p>
          </article>
        ))}
      </section>

      {concepts.length > 0 && (
        <section className="card mt-5 p-5">
          <h2 className="text-xl">What to revise</h2>
          <div className="revise-list mt-2">
            {concepts.map((concept) => {
              const title = conceptTitle(result.packId, concept);
              return (
                <div key={concept} className="revise-row">
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-[var(--ink-soft)]">Revise this missed idea.</p>
                  </div>
                  <Link
                    className="btn btn-outline"
                    href={`/session?topic=${result.packId}&repair=${encodeURIComponent(concept)}`}
                  >
                    Revise {title}
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div className="tip mt-5">{result.tip}</div>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link className="btn btn-primary" href={`/practise/${result.classLevel}/${encodeURIComponent(result.subject)}/${result.chapter}`}>Retake the chapter test</Link>
        <Link className="btn btn-outline" href={`/chapter/${result.classLevel}/${encodeURIComponent(result.subject)}/${result.chapter}`}>Open chapter</Link>
        <Link className="btn btn-outline" href="/progress">Progress</Link>
      </div>
    </main>
  );
}
