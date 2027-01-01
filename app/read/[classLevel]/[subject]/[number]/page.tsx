"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ChapterBook } from "@/components/book/ChapterBook";
import { PdfBook } from "@/components/book/PdfBook";
import styles from "@/components/book/book.module.css";
import { LangScope, LangSwitch } from "@/components/chapter/LangScope";
import { useReadingLang } from "@/components/chapter/lang";
import { LineIcon } from "@/components/LineIcon";
import { getRichChapter } from "@/lib/chapters";
import { findChapter } from "@/lib/curriculum";

/** #ncert opens the student's own copy of the official chapter. */
const OFFICIAL = "#ncert";

export default function ReadPage() {
  const params = useParams<{ classLevel: string; subject: string; number: string }>();
  const chapter = findChapter(Number(params.classLevel), decodeURIComponent(params.subject), Number(params.number));
  const [lang, setLang] = useReadingLang();
  const [official, setOfficial] = useState(false);
  const rich = chapter && getRichChapter(chapter.topicId, lang);

  useEffect(() => {
    const follow = () => setOfficial(window.location.hash === OFFICIAL);
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);

  if (!chapter || !rich) {
    return (
      <main className="page">
        <h1>This chapter has no book yet</h1>
        <Link className="btn btn-primary mt-4" href="/read">See the books you can read</Link>
      </main>
    );
  }

  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);
  return (
    <LangScope lang={lang}>
      <main className={styles.reader}>
        <header className={styles.head}>
          <Link
            className="round-btn"
            href={`/chapter/${chapter.classLevel}/${encodeURIComponent(chapter.subject)}/${chapter.number}`}
            aria-label={t("Back to the chapter", "अध्याय पर वापस")}
          >
            <LineIcon name="back" />
          </Link>
          <div>
            <h1>{rich.name ?? chapter.name}</h1>
            <p>{t(`Class ${chapter.classLevel} ${chapter.subject}`, `कक्षा ${chapter.classLevel} ${rich.subjectName ?? chapter.subject}`)}</p>
          </div>
          <div className={styles.choice} role="group" aria-label={t("Which book", "कौन-सी पुस्तक")}>
            <button type="button" aria-pressed={!official} onClick={() => (window.location.hash = "")}>{t("Our chapter", "हमारा अध्याय")}</button>
            <button type="button" aria-pressed={official} onClick={() => (window.location.hash = OFFICIAL)}>{t("NCERT textbook", "NCERT पुस्तक")}</button>
          </div>
          <LangSwitch lang={lang} onChange={setLang} />
        </header>
        {official
          ? <PdfBook key={lang} chapter={chapter} rich={rich} lang={lang} />
          : <ChapterBook chapter={chapter} rich={rich} lang={lang} />}
      </main>
    </LangScope>
  );
}
