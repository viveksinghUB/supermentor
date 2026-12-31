"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { findChapter } from "@/lib/curriculum";
import { schemeFor } from "@/lib/marking";

export default function MarkingChapterPage() {
  const params = useParams<{ classLevel: string; subject: string; number: string }>();
  const classLevel = Number(params.classLevel);
  const subject = decodeURIComponent(params.subject);
  const number = Number(params.number);
  const chapter = findChapter(classLevel, subject, number);
  const scheme = chapter ? schemeFor(chapter.topicId) : undefined;
  const [questionIndex, setQuestionIndex] = useState(0);
  const [shown, setShown] = useState(0);
  const [draft, setDraft] = useState("");

  if (!chapter || classLevel !== 9 || !scheme) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-8">
        Marking steps are ready for Class 9 Science. <Link href="/marking">Choose a chapter</Link>.
      </main>
    );
  }

  const question = scheme.questions[questionIndex];

  function openQuestion(index: number) {
    setQuestionIndex(index);
    setShown(0);
    setDraft("");
  }

  return (
    <main className="page-enter mx-auto max-w-4xl px-4 py-8">
      <p className="crumb">
        <Link href="/marking">Class 9 marking</Link>
        <span> · Chapter {chapter.number}</span>
      </p>
      <h1 className="mt-2 text-3xl">{chapter.name}</h1>
      <p className="mt-2 text-[var(--ink-soft)]">
        Write the answer first. Then reveal each mark. A mark is given for the point named in that step.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {scheme.questions.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`chip ${index === questionIndex ? "chip-on" : ""}`}
            onClick={() => openQuestion(index)}
          >
            Answer {index + 1} · {item.marks} marks
          </button>
        ))}
      </div>

      <section className="card mt-4 p-5">
        <p className="eyebrow">{question.marks} marks</p>
        <h2 className="mt-1 text-2xl">{question.prompt}</h2>
        <label className="mt-4 block text-sm text-[var(--ink-soft)]" htmlFor="mark-draft">
          Your answer
        </label>
        <textarea
          id="mark-draft"
          className="mt-1 min-h-28 w-full rounded-lg border border-[var(--line)] bg-white px-3 py-2"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Write the answer before you look at the marks"
        />
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShown((value) => Math.min(question.steps.length, value + 1))}
            disabled={shown >= question.steps.length}
          >
            Show the next mark
          </button>
          <button type="button" className="btn btn-outline" onClick={() => setShown(0)}>
            Hide the marks
          </button>
        </div>
      </section>

      <ol className="mt-4 grid gap-3">
        {question.steps.slice(0, shown).map((step) => (
          <li key={step.mark} className="card mark-step p-4">
            <p className="eyebrow">Mark {step.mark} of {question.marks}</p>
            <p className="mt-1 font-semibold">{step.looksFor}</p>
            <p className="mt-2 text-sm">A full answer includes: {step.model}</p>
          </li>
        ))}
      </ol>

      {shown === question.steps.length && (
        <p className="mt-4 text-sm text-[var(--ink-soft)]">
          These {question.marks} marks are the points this answer can earn. They are not a score for the draft above.
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        <Link className="btn btn-outline" href={`/session?topic=${chapter.topicId}&path=new`}>
          Return to the lesson
        </Link>
        <Link className="btn btn-outline" href={`/practise/9/Science/${chapter.number}`}>
          Practise the unit test
        </Link>
      </div>
    </main>
  );
}
