"use client";

import type { ReactNode } from "react";
import { useText } from "@/components/chapter/lang";
import { Rich } from "@/components/chapter/Rich";
import { plain } from "@/lib/chapters/text";
import type { Check } from "@/lib/chapters/types";
import { useBookMemory } from "./memory";
import styles from "./book.module.css";

/*
 * Parts of a page that react. Each one always takes the height it needs at its fullest,
 * so nothing on a printed page moves when a student answers or opens a step.
 */

export function PageCheck({ check, id, number, of }: { check: Check; id: string; number: number; of: number }) {
  const t = useText();
  const { values, set, ask } = useBookMemory();
  const chosen: number | undefined = values[id];
  const right = chosen === check.answerIndex;
  const fallback = t("Look at the page again, then try another option.", "पृष्ठ फिर से देखिए और दूसरा विकल्प चुनिए।");
  const says = (index: number) => (index === check.answerIndex ? check.why : check.traps?.[index] ?? fallback);

  return (
    <section className={styles.check} aria-label={t(`Quick check ${number} of ${of}`, `झटपट जाँच ${number} / ${of}`)}>
      <p className={styles.tag}>{t(`Quick check ${number} of ${of}`, `झटपट जाँच ${number} / ${of}`)}</p>
      <p><Rich>{check.prompt}</Rich></p>
      <div className={styles.options}>
        {check.options.map((option, index) => (
          <button
            key={option}
            type="button"
            disabled={right}
            aria-pressed={chosen === index}
            data-state={chosen === index ? (right ? "right" : "wrong") : undefined}
            onClick={() => set(id, index)}
          >
            <span aria-hidden="true">{String.fromCharCode(65 + index)}</span>
            <span><Rich>{option}</Rich></span>
          </button>
        ))}
      </div>
      <div className={styles.verdicts}>
        {check.options.map((option, index) => (
          <div key={option} className={styles.unseen} aria-hidden="true">
            <Verdict right={index === check.answerIndex} text={says(index)} ask={index !== check.answerIndex ? <span>{t("Ask SuperMentor why", "SuperMentor से पूछिए क्यों")}</span> : null} />
          </div>
        ))}
        <div aria-live="polite">
          {chosen === undefined ? (
            <p className={styles.hint}>{t("Choose an answer.", "एक उत्तर चुनिए।")}</p>
          ) : (
            <Verdict
              right={right}
              text={says(chosen)}
              ask={
                !right && ask ? (
                  <button
                    type="button"
                    onClick={() =>
                      ask(
                        t(
                          `In the quick check "${plain(check.prompt)}" I chose "${plain(check.options[chosen])}". Why is that not right?`,
                          `झटपट जाँच "${plain(check.prompt)}" में मैंने "${plain(check.options[chosen])}" चुना। यह सही क्यों नहीं है?`,
                        ),
                      )
                    }
                  >
                    {t("Ask SuperMentor why", "SuperMentor से पूछिए क्यों")}
                  </button>
                ) : null
              }
            />
          )}
        </div>
      </div>
    </section>
  );
}

function Verdict({ right, text, ask }: { right: boolean; text: string; ask: ReactNode }) {
  const t = useText();
  return (
    <div className={styles.verdict} data-state={right ? "right" : "wrong"}>
      <p>
        <strong>{right ? t("Correct. ", "सही। ") : t("Not yet. ", "अभी नहीं। ")}</strong>
        <Rich>{text}</Rich>
      </p>
      {ask}
    </div>
  );
}

/** One line of a worked example. It waits for the student, and only the next one can be opened. */
export function Step({ id, index, last, children }: { id: string; index: number; last?: boolean; children: ReactNode }) {
  const t = useText();
  const { values, set } = useBookMemory();
  const shown = values[id] ?? 0;
  const label = last ? t("Show the answer", "उत्तर दिखाइए") : t(`Show step ${index + 1}`, `चरण ${index + 1} दिखाइए`);
  return (
    <div className={styles.step}>
      <div className={index < shown ? undefined : styles.unseen}>{children}</div>
      {index === shown && <button type="button" onClick={() => set(id, index + 1)}>{label}</button>}
      {index > shown && <span aria-hidden="true" />}
    </div>
  );
}

export function ShowAll({ id, count }: { id: string; count: number }) {
  const t = useText();
  const { values, set } = useBookMemory();
  const all = (values[id] ?? 0) >= count;
  return (
    <button type="button" className={styles.small} onClick={() => set(id, all ? 0 : count)}>
      {all ? t("Hide the steps", "चरण छिपाइए") : t("Show all", "सब दिखाइए")}
    </button>
  );
}

const RECALL = "revise.hidden";

/** Hides every formula, so the student can recall each one before looking. */
export function RecallSwitch() {
  const t = useText();
  const { values, set } = useBookMemory();
  const round = values[RECALL] ?? 0;
  // Odd rounds are hidden. Each round starts with nothing revealed.
  return (
    <button type="button" className={styles.small} onClick={() => set(RECALL, round + 1)}>
      {round % 2 ? t("Show all", "सब दिखाइए") : t("Hide and recall", "छिपाकर याद कीजिए")}
    </button>
  );
}

export function FormulaRow({ id, label, formula }: { id: string; label: string; formula: string }) {
  const t = useText();
  const { values, set } = useBookMemory();
  const round = values[RECALL] ?? 0;
  const hidden = round % 2 === 1 && values[id] !== round;
  return (
    <div className={styles.formulaRow}>
      <span>{label}</span>
      <span className={styles.step}>
        <strong className={hidden ? styles.unseen : undefined}><Rich>{formula}</Rich></strong>
        {hidden && <button type="button" onClick={() => set(id, round)}>{t("Reveal", "दिखाइए")}</button>}
      </span>
    </div>
  );
}

/** Opens the tutor from the last page. */
export function AskButton() {
  const t = useText();
  const { ask } = useBookMemory();
  return ask ? <button type="button" className="btn btn-outline" onClick={() => ask()}>{t("Ask SuperMentor", "SuperMentor से पूछिए")}</button> : null;
}
