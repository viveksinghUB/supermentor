"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { getPack } from "@/lib/packs";
import { correctText } from "@/lib/score";

function BankInner() {
  const params = useSearchParams();
  const pack = getPack(params.get("topic") || "c10-05");
  const [openId, setOpenId] = useState<string | null>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  if (!pack) return <main className="p-8">Choose a chapter first.</main>;

  const items = pack.classLevel <= 10 ? pack.unitTest : pack.mcqs.map((item) => ({ kind: "mcq" as const, ...item }));

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <p className="eyebrow">Question bank</p>
      <h1 className="mt-1 text-3xl">{pack.chapterName}</h1>
      <p className="muted">Class {pack.classLevel} · {pack.subject} · {pack.topic}</p>
      <div className="mt-5 space-y-3">
        {items.map((item, index) => (
          <article key={item.id} className="card p-4">
            <button type="button" className="text-left font-semibold" onClick={() => setOpenId(item.id)}>
              {index + 1}. {item.prompt}
            </button>
            {openId === item.id && (
              <div className="mt-3">
                {"options" in item && (
                  <ul className="mb-3 list-disc pl-5 text-sm">
                    {item.options.map((option) => <li key={option}>{option}</li>)}
                  </ul>
                )}
                {!revealed[item.id] ? (
                  <button type="button" className="btn btn-primary" onClick={() => setRevealed((current) => ({ ...current, [item.id]: true }))}>
                    Check
                  </button>
                ) : (
                  <div>
                    <p>Answer: {correctText(item)}</p>
                    <p className="mt-2 text-sm">{item.why}</p>
                    <Link className="btn btn-outline mt-3" href={`/session?topic=${pack.id}`}>Ask RajSchoolSuperMentor</Link>
                  </div>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}

export default function BankPage() {
  return (
    <Suspense fallback={<main className="p-8">Opening the question bank…</main>}>
      <BankInner />
    </Suspense>
  );
}
