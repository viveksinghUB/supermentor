"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LangScope } from "@/components/chapter/LangScope";
import { getPack } from "@/lib/packs";
import { hindiTest } from "@/lib/packs/hindi";

type Result = {
  lang?: "en" | "hi";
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

function conceptTitle(packId: string, concept: string, lang?: "en" | "hi") {
  const hindi = lang === "hi" ? hindiTest(packId)?.concepts[concept] : undefined;
  if (hindi) return hindi;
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

  const t = (en: string, hi: string) => (result.lang === "hi" ? hi : en);
  const missedCount = result.total - result.score;
  const concepts = [...new Set(result.missed.map((item) => item.concept))].slice(0, 3);

  return (
    <LangScope lang={result.lang ?? "en"}>
    <main className="mx-auto max-w-3xl px-4 py-8">
      <p className="eyebrow">{t("Unit test result", "इकाई परीक्षा का परिणाम")}</p>
      <h1 className="mt-1 text-4xl">{t(`${result.score} of ${result.total}`, `${result.score} / ${result.total}`)}</h1>
      <p className="mt-2">
        {missedCount === 0
          ? t("All ten ideas held. You can still ask a follow-up or return to the chapter.", "सभी दस उत्तर सही हैं। आप और प्रश्न पूछ सकते हैं या अध्याय पर लौट सकते हैं।")
          : t(
              `${result.score} of ${result.total}. ${missedCount === 1 ? "One idea" : `${missedCount} ideas`} to revise.`,
              `${missedCount} ${missedCount === 1 ? "प्रश्न" : "प्रश्नों"} को फिर से दोहराइए।`,
            )}
      </p>
      <p className="mt-1 text-[var(--ink-soft)]">{Math.round((result.score / result.total) * 100)}%</p>

      <section className="mt-5 space-y-3">
        {result.missed.map((item) => (
          <article key={item.prompt} className="card p-4">
            <p className="eyebrow">{conceptTitle(result.packId, item.concept, result.lang)}</p>
            <p className="mt-1 font-semibold">{item.prompt}</p>
            <p className="mt-2 text-sm">{t("Your answer", "आपका उत्तर")}: {item.given}</p>
            <p className="text-sm">{t("Correct answer", "सही उत्तर")}: {item.answer}</p>
            <p className="mt-2 text-sm">{item.why}</p>
          </article>
        ))}
      </section>

      {concepts.length > 0 && (
        <section className="card mt-5 p-5">
          <h2 className="text-xl">{t("What to revise", "क्या दोहराना है")}</h2>
          <div className="revise-list mt-2">
            {concepts.map((concept) => {
              const title = conceptTitle(result.packId, concept, result.lang);
              return (
                <div key={concept} className="revise-row">
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-[var(--ink-soft)]">{t("Revise this missed idea.", "इस विषय को दोहराइए।")}</p>
                  </div>
                  <Link
                    className="btn btn-outline"
                    href={`/session?topic=${result.packId}&repair=${encodeURIComponent(concept)}`}
                  >
                    {t(`Revise ${title}`, "ट्यूटर के साथ दोहराइए")}
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div className="tip mt-5">{result.tip}</div>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link className="btn btn-primary" href={`/practise/${result.classLevel}/${encodeURIComponent(result.subject)}/${result.chapter}`}>{t("Retake the chapter test", "परीक्षा फिर दीजिए")}</Link>
        <Link className="btn btn-outline" href={`/chapter/${result.classLevel}/${encodeURIComponent(result.subject)}/${result.chapter}`}>{t("Open chapter", "अध्याय खोलिए")}</Link>
        <Link className="btn btn-outline" href="/progress">{t("Progress", "प्रगति")}</Link>
      </div>
    </main>
    </LangScope>
  );
}
