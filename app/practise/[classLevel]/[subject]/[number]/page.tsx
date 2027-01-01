"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useReadingLang } from "@/components/chapter/lang";
import { LangScope, LangSwitch } from "@/components/chapter/LangScope";
import { getRichChapter } from "@/lib/chapters";
import { findChapter } from "@/lib/curriculum";
import { getPack } from "@/lib/packs";
import { hindiTest } from "@/lib/packs/hindi";
import { addTest } from "@/lib/progress";
import { correctText, markItem } from "@/lib/score";

export default function UnitTestPage() {
  const params = useParams<{ classLevel: string; subject: string; number: string }>();
  const router = useRouter();
  const classLevel = Number(params.classLevel);
  const subject = decodeURIComponent(params.subject);
  const number = Number(params.number);
  const chapter = findChapter(classLevel, subject, number);
  const pack = chapter ? getPack(chapter.topicId) : undefined;
  const [lang, setLang] = useReadingLang();
  const hindi = pack ? hindiTest(pack.id) : undefined;
  const inHindi = lang === "hi" && hindi !== undefined;
  const t = (en: string, hi: string) => (inHindi ? hi : en);
  const questions = (inHindi ? hindi.unitTest : pack?.unitTest) ?? [];

  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [confirm, setConfirm] = useState(false);

  const current = questions[index];
  const answered = useMemo(
    () => questions.filter((question) => (answers[question.id] ?? "").trim()).length,
    [answers, questions],
  );

  if (!chapter || !pack || classLevel > 10) {
    return <main className="mx-auto max-w-3xl px-4 py-8">Open Practise and choose a Class 9 or 10 chapter.</main>;
  }

  function submit() {
    if (!pack || !chapter) return;
    const missed = questions
      .filter((question) => !markItem(question, answers[question.id] ?? ""))
      .map((question) => ({
        prompt: question.prompt,
        concept: question.concept,
        given: answers[question.id]?.trim() || t("Skipped", "छोड़ दिया"),
        answer: correctText(question),
        why: question.why,
      }));
    const score = questions.length - missed.length;
    addTest({
      classLevel: chapter.classLevel,
      subject: chapter.subject,
      chapter: chapter.number,
      chapterName: chapter.name,
      topicId: pack.id,
      score,
      total: questions.length,
      missed,
    });
    sessionStorage.setItem(
      "supermentor.lastTest",
      JSON.stringify({ packId: pack.id, score, total: questions.length, missed, lang: inHindi ? "hi" : "en", tip: inHindi ? hindi.examTip : pack.examTip, classLevel, subject, chapter: number, chapterName: chapter.name }),
    );
    router.push("/practise/result");
  }

  const name = (inHindi && getRichChapter(pack.id, "hi")?.name) || chapter.name;
  const scope = inHindi ? "hi" : "en";

  if (!started) {
    return (
      <LangScope lang={scope}>
      <main className="mx-auto max-w-3xl px-4 py-8">
        {hindi && <div className="mb-4 flex"><LangSwitch lang={lang} onChange={setLang} /></div>}
        <p className="eyebrow">{t("Unit test", "इकाई परीक्षा")}</p>
        <h1 className="mt-1 text-3xl">{t("Class", "कक्षा")} {classLevel} · {t("Chapter", "अध्याय")} {number} {name}</h1>
        <section className="card mt-5 p-5">
          <p>{t("10 questions, one mark each. You can skip and return. Submit when you are ready. There is no timer.", "10 प्रश्न, हर एक 1 अंक का। कोई प्रश्न छोड़कर बाद में लौट सकते हैं। तैयार होने पर जमा कीजिए। समय की कोई सीमा नहीं है।")}</p>
          <button type="button" className="btn btn-primary mt-4" onClick={() => setStarted(true)}>{t("Start", "शुरू कीजिए")}</button>
        </section>
      </main>
      </LangScope>
    );
  }

  return (
    <LangScope lang={scope}>
    <main className="mx-auto max-w-4xl px-4 py-8">
      <p className="eyebrow">{t("Class", "कक्षा")} {classLevel} · {t("Chapter", "अध्याय")} {number} {name} · {t("Unit test · 10 questions", "इकाई परीक्षा · 10 प्रश्न")}</p>
      <h1 className="mt-1 text-2xl">{t(`Question ${index + 1} of ${questions.length}`, `प्रश्न ${index + 1} / ${questions.length}`)}</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {questions.map((question, questionIndex) => {
          const done = Boolean((answers[question.id] ?? "").trim());
          return (
            <button
              key={question.id}
              type="button"
              className={`chip ${questionIndex === index ? "chip-on" : ""}`}
              onClick={() => setIndex(questionIndex)}
            >
              {questionIndex + 1}{done ? t(" · answered", " · उत्तर दिया") : ""}
            </button>
          );
        })}
      </div>
      <section className="card mt-4 p-5">
        <p>{current.prompt}</p>
        {current.kind === "mcq" ? (
          <div className="mt-4 grid gap-2">
            {current.options.map((option, optionIndex) => {
              const letter = String.fromCharCode(65 + optionIndex);
              return (
                <button
                  key={option}
                  type="button"
                  className={`rounded-xl border px-3 py-2 text-left ${answers[current.id] === letter ? "border-[var(--primary)] bg-[var(--cyan-wash)]" : "border-[var(--line)]"}`}
                  onClick={() => setAnswers((currentAnswers) => ({ ...currentAnswers, [current.id]: letter }))}
                >
                  {letter}. {option}
                </button>
              );
            })}
          </div>
        ) : (
          <input
            className="mt-4 w-full rounded-xl border border-[var(--line)] px-3 py-2"
            value={answers[current.id] ?? ""}
            onChange={(event) => setAnswers((currentAnswers) => ({ ...currentAnswers, [current.id]: event.target.value }))}
            aria-label={t("Short answer", "लघु उत्तर")}
          />
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="btn btn-outline" onClick={() => setIndex(Math.max(0, index - 1))}>{t("Back", "पीछे")}</button>
          <button type="button" className="btn btn-outline" onClick={() => setIndex(Math.min(questions.length - 1, index + 1))}>{t("Skip or next", "छोड़िए या आगे")}</button>
          <button type="button" className="btn btn-primary" onClick={() => setConfirm(true)}>{t("Submit", "जमा कीजिए")}</button>
        </div>
        <p className="mt-3 text-sm text-[var(--ink-soft)]">{t(`${answered} of ${questions.length} answered`, `${questions.length} में से ${answered} के उत्तर दिए`)}</p>
      </section>
      {confirm && (
        <section className="card mt-4 p-5">
          <p>{t("Submit this unit test? You can still go back and change an answer.", "परीक्षा जमा करें? आप अभी भी लौटकर उत्तर बदल सकते हैं।")}</p>
          <div className="mt-3 flex gap-2">
            <button type="button" className="btn btn-primary" onClick={submit}>{t("Yes, submit", "हाँ, जमा कीजिए")}</button>
            <button type="button" className="btn btn-outline" onClick={() => setConfirm(false)}>{t("Keep working", "अभी और करना है")}</button>
          </div>
        </section>
      )}
      <p className="mt-4"><Link href={`/chapter/${classLevel}/${encodeURIComponent(subject)}/${number}`}>{t("Return to chapter", "अध्याय पर लौटिए")}</Link></p>
    </main>
    </LangScope>
  );
}
