"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { useText } from "@/components/chapter/lang";
import { LangScope } from "@/components/chapter/LangScope";
import { Rich } from "@/components/chapter/Rich";
import styles from "@/components/courses/courses.module.css";
import { NoCourse } from "@/components/courses/NoCourse";
import { useCourse } from "@/components/courses/useCourse";
import type { Course } from "@/lib/courses/types";

export default function CourseTestPage() {
  return (
    <Suspense fallback={<main className="page">Opening…</main>}>
      <OpenTest />
    </Suspense>
  );
}

function OpenTest() {
  const course = useCourse();
  if (course === undefined) return <main className="page">Opening…</main>;
  if (!course?.test.length) return <NoCourse />;
  return <LangScope lang={course.lang}><Test course={course} /></LangScope>;
}

/** All the questions on one page. Answers and reasons show only after the student submits. */
function Test({ course }: { course: Course }) {
  const t = useText();
  const { test, rich, id } = course;
  const [chosen, setChosen] = useState<Record<number, number>>({});
  const [marked, setMarked] = useState(false);
  const top = useRef<HTMLHeadingElement>(null);
  const score = test.filter((check, index) => chosen[index] === check.answerIndex).length;
  const answered = Object.keys(chosen).length;

  useEffect(() => {
    if (!marked) return;
    top.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [marked]);

  return (
    <main className={`page ${styles.narrow}`}>
      <p className="eyebrow">{rich.name} · {t("Made by AI", "AI ने बनाया")}</p>
      <h1 ref={top} tabIndex={-1} style={{ outline: "none" }}>
        {marked ? t(`You got ${score} of ${test.length}`, `${test.length} में से ${score} सही`) : t(`${test.length}-question test`, `${test.length} प्रश्नों की परीक्षा`)}
      </h1>
      <p className="lead">
        {marked
          ? t("Read the reason under each question you missed.", "जो प्रश्न गलत हुए, उनके नीचे कारण पढ़िए।")
          : t("One mark each. There is no timer.", "हर प्रश्न 1 अंक का है। समय की कोई सीमा नहीं है।")}
      </p>
      {test.map((check, index) => (
        <section key={check.prompt} className={`card ${styles.question}`}>
          <fieldset>
            <legend><strong>{index + 1}.</strong> <Rich>{check.prompt}</Rich></legend>
            <div className={styles.options}>
              {check.options.map((option, place) => {
                const right = place === check.answerIndex;
                const mine = chosen[index] === place;
                return (
                  <label key={option} data-state={marked ? (right ? "right" : mine ? "wrong" : undefined) : undefined}>
                    <input
                      type="radio"
                      name={`question-${index}`}
                      checked={mine}
                      disabled={marked}
                      onChange={() => setChosen({ ...chosen, [index]: place })}
                    />
                    <span><Rich>{option}</Rich></span>
                    {marked && (right || mine) && <em>{right ? t("Right answer", "सही उत्तर") : t("Your answer", "आपका उत्तर")}</em>}
                  </label>
                );
              })}
            </div>
          </fieldset>
          {marked && (
            <p className={styles.why}>
              {chosen[index] !== undefined && chosen[index] !== check.answerIndex && check.traps?.[chosen[index]] && <><Rich>{check.traps[chosen[index]]}</Rich> </>}
              <Rich>{check.why}</Rich>
            </p>
          )}
        </section>
      ))}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {marked ? (
          <button type="button" className="btn btn-primary" onClick={() => { setChosen({}); setMarked(false); window.scrollTo({ top: 0 }); }}>
            {t("Take it again", "फिर से दीजिए")}
          </button>
        ) : (
          <>
            <button type="button" className="btn btn-primary" disabled={answered === 0} onClick={() => setMarked(true)}>{t("Submit", "जमा कीजिए")}</button>
            <span className="muted">{t(`${answered} of ${test.length} answered`, `${test.length} में से ${answered} के उत्तर दिए`)}</span>
          </>
        )}
        <Link className="btn btn-outline" href={`/courses/open?id=${id}`}>{t("Back to the course", "कोर्स पर वापस")}</Link>
      </div>
    </main>
  );
}
