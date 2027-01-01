"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LangSwitch } from "@/components/chapter/LangScope";
import { useText } from "@/components/chapter/lang";
import { LineIcon } from "@/components/LineIcon";
import { ToolPills } from "@/components/tools/ToolPills";
import { TutorPanel } from "@/components/tutor/TutorPanel";
import { useTutor } from "@/components/tutor/useTutor";
import { officialFile, stepOfPart } from "@/lib/books";
import type { Lang, RichChapter } from "@/lib/chapters/types";
import { addSession } from "@/lib/progress";
import type { ChapterRef, TopicPack } from "@/lib/types";
import type { NextLink } from "./atoms";
import { ChatContext } from "./BookStage";
import { ChapterBook } from "./ChapterBook";
import { BookMemoryProvider } from "./memory";
import { PdfBook } from "./PdfBook";
import styles from "./book.module.css";

/** In the address, #ncert opens the official chapter. */
const OFFICIAL = "#ncert";
const CHAT_KEY = "supermentor.book.chat";
/** From this width the tutor sits beside the book. Below it, the tutor opens over the book. */
const BESIDE = "(min-width: 1180px)";

function readDone(key: string): string[] {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    return Array.isArray(stored) ? stored.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

/** A chapter as a book that fills the window, with its tools above it and the tutor beside it. */
export function BookReader({
  chapter,
  rich,
  pack,
  lang,
  onLang,
  own,
}: {
  chapter: ChapterRef;
  rich: RichChapter;
  /** The written chapter's tools, tutor and test. */
  pack?: TopicPack;
  lang: Lang;
  onLang?: (lang: Lang) => void;
  /** Set for a course made from a student's PDF. */
  own?: { label: string; note: string; testHref: string; questions: number };
}) {
  const t = useText();
  const subject = rich.subjectName ?? chapter.subject;
  const doneKey = `supermentor.reader.v1:${rich.id}`;
  const [official, setOfficial] = useState(false);
  const [done, setDone] = useState<string[]>([]);
  const [view, setView] = useState<string[]>([]);
  const [values, setValues] = useState<Record<string, number>>({});
  const [chat, setChat] = useState(false);
  const [question, setQuestion] = useState<{ text: string } | null>(null);
  const hasOfficial = !own && Boolean(officialFile(chapter, lang));

  useEffect(() => {
    const follow = () => setOfficial(window.location.hash === OFFICIAL);
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);

  useEffect(() => setDone(readDone(doneKey)), [doneKey]);

  useEffect(() => {
    setChat(Boolean(pack) && window.matchMedia(BESIDE).matches && window.localStorage.getItem(CHAT_KEY) !== "closed");
  }, [pack]);

  const show = useCallback((open: boolean) => {
    setChat(open);
    if (window.matchMedia(BESIDE).matches) window.localStorage.setItem(CHAT_KEY, open ? "open" : "closed");
  }, []);

  const next = useMemo((): NextLink[] => {
    if (own) return own.questions ? [{ href: own.testHref, primary: true, label: lang === "hi" ? `${own.questions} प्रश्नों की परीक्षा दीजिए` : `Take the ${own.questions}-question test` }] : [];
    if (!pack) return [];
    const base = `${chapter.classLevel}/${encodeURIComponent(chapter.subject)}/${chapter.number}`;
    return [
      { href: `/practise/${base}`, primary: true, label: lang === "hi" ? "10 प्रश्नों की परीक्षा दीजिए" : "Take the 10-question test" },
      { href: `/bank?topic=${pack.id}`, label: lang === "hi" ? "प्रश्न बैंक (English)" : "Question bank" },
    ];
    // `own` is written inline by its page, so follow what is in it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [own?.testHref, own?.questions, pack, chapter, lang]);

  // A part counts as read once its last page has been open.
  useEffect(() => {
    const ended = rich.sections.filter((section) => {
      const last = section.checks.length ? `c${section.checks.length - 1}` : String(section.blocks.length - 1);
      return view.some((key) => key === `${section.id}.${last}` || (!section.checks.length && key.startsWith(`${section.id}.${last}.`)));
    });
    const fresh = ended.map((section) => section.id).filter((id) => !readDone(doneKey).includes(id));
    if (!fresh.length) return;
    const before = readDone(doneKey);
    const all = [...before, ...fresh];
    window.localStorage.setItem(doneKey, JSON.stringify(all));
    setDone(all);
    if (!before.length && pack) {
      addSession({
        classLevel: chapter.classLevel,
        subject: chapter.subject,
        chapter: chapter.number,
        chapterName: chapter.name,
        topic: pack.topic,
        topicId: pack.id,
        kind: "explain",
      });
    }
  }, [view, rich, doneKey, pack, chapter]);

  const memory = useMemo(
    () => ({
      values,
      set: (key: string, value: number) => setValues((old) => ({ ...old, [key]: value })),
      ask: pack
        ? (text?: string) => {
            show(true);
            if (text) setQuestion({ text });
          }
        : undefined,
    }),
    [values, pack, show],
  );
  const chatButton = useMemo(() => (pack ? { open: chat, show: () => show(true) } : null), [pack, chat, show]);
  const read = rich.sections.filter((section) => done.includes(section.id)).length;
  const reading = useMemo(() => {
    const keys = view.filter((key) => key !== "cover" && key !== "contents");
    return official || !keys.length ? null : { keys, step: stepOfPart(keys[keys.length - 1].split(".")[0]) };
  }, [view, official]);

  return (
    <BookMemoryProvider value={memory}>
      <ChatContext.Provider value={chatButton}>
        <main className={styles.reader}>
          <div className={styles.main}>
            <header className={styles.head}>
              <Link
                className="round-btn"
                href={own ? "/courses" : `/chapters?class=${chapter.classLevel}&subject=${encodeURIComponent(chapter.subject)}`}
                aria-label={own ? t("Back to My courses", "मेरे कोर्स पर वापस") : t(`Back to Class ${chapter.classLevel} ${subject} chapters`, `कक्षा ${chapter.classLevel} ${subject} के अध्यायों पर वापस`)}
              >
                <LineIcon name="back" />
              </Link>
              <div>
                <h1>{own ? rich.name : `${chapter.number}. ${rich.name ?? chapter.name}`}</h1>
                <p>
                  {own ? own.label : t(`Class ${chapter.classLevel} ${subject}`, `कक्षा ${chapter.classLevel} ${subject}`)}
                  {" · "}
                  {t(`${read} of ${rich.sections.length} parts read`, `${rich.sections.length} में से ${read} भाग पढ़े`)}
                </p>
              </div>
              {onLang && <LangSwitch lang={lang} onChange={onLang} />}
            </header>
            {(hasOfficial || pack) && (
              <div className={styles.tools}>
                {hasOfficial && (
                  <div className={styles.choice} role="group" aria-label={t("Which book", "कौन-सी पुस्तक")}>
                    <button type="button" aria-pressed={!official} onClick={() => (window.location.hash = "")}>{t("Our book", "हमारी पुस्तक")}</button>
                    <button type="button" aria-pressed={official} onClick={() => (window.location.hash = OFFICIAL)}>NCERT</button>
                  </div>
                )}
                {pack && <ToolPills pack={pack} />}
              </div>
            )}
            {own && <p className={styles.ownNote}>{own.note}</p>}
            {official && hasOfficial ? (
              <PdfBook key={lang} chapter={chapter} rich={rich} lang={lang} />
            ) : (
              <ChapterBook chapter={chapter} rich={rich} lang={lang} next={next} label={own?.label} done={done} onView={setView} />
            )}
          </div>
          {pack && (
            <aside className={styles.chat} data-open={chat || undefined}>
              <BookChat topicId={pack.id} reading={reading} question={question} onClose={() => show(false)} />
            </aside>
          )}
        </main>
      </ChatContext.Provider>
    </BookMemoryProvider>
  );
}

/** The tutor, told which pages are open. It stays mounted while hidden, so the conversation is kept. */
function BookChat({ topicId, reading, question, onClose }: {
  topicId: string;
  reading: { keys: string[]; step: number } | null;
  /** A question sent from the page. */
  question: { text: string } | null;
  onClose: () => void;
}) {
  const tutor = useTutor(topicId, { record: false, reading });
  const sent = useRef<typeof question>(null);
  useEffect(() => {
    if (!question || sent.current === question || tutor.busy) return;
    sent.current = question;
    tutor.ask(question.text);
  }, [question, tutor]);
  return <TutorPanel tutor={tutor} onClose={onClose} />;
}
