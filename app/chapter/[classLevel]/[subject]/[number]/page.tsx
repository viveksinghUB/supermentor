"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { ChapterReader } from "@/components/chapter/ChapterReader";
import { useReadingLang } from "@/components/chapter/lang";
import { LangScope } from "@/components/chapter/LangScope";
import { ChapterTutor } from "@/components/tutor/TutorPanel";
import { getRichChapter } from "@/lib/chapters";
import { findChapter } from "@/lib/curriculum";
import { getPack } from "@/lib/packs";
import { chapterStatus, rememberChapter } from "@/lib/progress";

export default function ChapterHomePage() {
  const params = useParams<{ classLevel: string; subject: string; number: string }>();
  const classLevel = Number(params.classLevel);
  const subject = decodeURIComponent(params.subject);
  const number = Number(params.number);
  const [lang, setLang] = useReadingLang();
  const chapter = findChapter(classLevel, subject, number);
  const pack = chapter ? getPack(chapter.topicId) : undefined;

  useEffect(() => {
    if (chapter && pack) {
      rememberChapter({
        classLevel: chapter.classLevel,
        subject: chapter.subject,
        chapter: chapter.number,
        chapterName: chapter.name,
        topicId: pack.id,
      });
    }
  }, [chapter, pack]);

  if (!chapter || !pack) {
    return <main className="mx-auto max-w-3xl px-4 py-8">This chapter is not in the list. Open Books and choose again.</main>;
  }

  const rich = getRichChapter(pack.id, lang);
  if (rich) {
    return (
      <LangScope lang={lang}>
        <ChapterReader
          chapter={chapter}
          rich={rich}
          pack={pack}
          lang={lang}
          onLang={setLang}
          aside={<ChapterTutor topicId={pack.id} />}
        />
      </LangScope>
    );
  }

  const status = chapterStatus(chapter.classLevel, chapter.subject, chapter.number);
  const senior = chapter.classLevel >= 11;
  const workingNote =
    senior && chapter.name !== pack.chapterName
      ? `This chapter opens with ${pack.topic}, the ${chapter.subject} topic ready to study in Class ${chapter.classLevel}.`
      : null;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <p className="crumb">
        <Link href={`/shelf?class=${chapter.classLevel}`}>Class {chapter.classLevel}</Link>
        <span> · </span>
        <Link href={`/chapters?class=${chapter.classLevel}&subject=${encodeURIComponent(chapter.subject)}`}>{chapter.subject}</Link>
      </p>
      <h1 className="mt-2 text-4xl">Chapter {chapter.number}: {chapter.name}</h1>
      <p className="mt-2 text-[var(--ink-soft)]">{status.label}. Study notes for {pack.topic}.</p>
      {workingNote && <p className="mt-3">{workingNote}</p>}
      <div className="mt-5 flex flex-wrap gap-3">
        <Link className="btn btn-primary" href={`/session?topic=${pack.id}${chapter.classLevel === 9 ? "&path=new" : ""}`}>Start the lesson</Link>
        {chapter.classLevel === 9 && (
          <Link className="btn btn-outline" href={`/marking/9/Science/${chapter.number}`}>How answers earn marks</Link>
        )}
      </div>

      <section className="notes-block mt-6">
        <p className="eyebrow">Notes</p>
        <h2 className="mt-1 text-2xl">What you will study</h2>
        <p className="mt-2">{pack.beats[0]?.text.split("\n\n")[0]}</p>
        <h3 className="mt-5 text-lg">Topics covered, in order</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          {pack.beats.map((beat) => (
            <li key={beat.title}>{beat.title}</li>
          ))}
        </ol>
      </section>

      <section className="notes-block mt-4">
        <p className="eyebrow">Diagram</p>
        <h2 className="mt-1 text-2xl">Open the lesson to use the picture</h2>
        <p className="mt-2 text-[var(--ink-soft)]">
          Each step of {pack.topic} has a diagram you can change. The lesson keeps the notes, the diagram, and the revision on one desk.
        </p>
      </section>

      <section className="notes-block mt-4">
        <p className="eyebrow">Revision</p>
        <h2 className="mt-1 text-2xl">Quick revision</h2>
        <div className="tip mt-3">{pack.examTip}</div>
        <ul className="revise-points">
          {pack.repairs.map((item) => (
            <li key={item.concept}><strong>{item.title}.</strong> {item.mixup}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          {senior ? (
            <Link className="btn btn-outline" href={`/session?topic=${pack.id}&path=seen`}>Take the 5-question check</Link>
          ) : (
            <Link className="btn btn-outline" href={`/practise/${chapter.classLevel}/${encodeURIComponent(chapter.subject)}/${chapter.number}`}>
              Practise unit test
            </Link>
          )}
          <Link className="btn btn-outline" href={`/bank?topic=${pack.id}`}>Question bank</Link>
        </div>
      </section>
    </main>
  );
}
