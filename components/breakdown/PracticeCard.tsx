"use client";

import { useState } from "react";
import { Rich } from "@/components/chapter/Rich";
import type { PracticeProblem } from "@/lib/breakdown/types";
import styles from "./breakdown.module.css";
import { WorkLines } from "./WorkLines";

type Props = { item: PracticeProblem; number: number; onUse: () => void; onSolved: () => void };

/** A similar problem to try: options, a hint, and the working once it is wanted. */
export function PracticeCard({ item, number, onUse, onSolved }: Props) {
  const [chosen, setChosen] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
  const [solution, setSolution] = useState(false);
  const right = chosen === item.answerIndex;
  const settled = right || solution;

  return (
    <article className={`card ${styles.part}`} onClickCapture={onUse} onFocusCapture={onUse}>
      <h3>Practice {number}</h3>
      <p className={styles.question}><Rich>{item.question}</Rich></p>
      <div className="option-list">
        {item.options.map((option, index) => {
          const look =
            settled && index === item.answerIndex ? "is-right" : index === chosen && !right ? "is-wrong" : settled ? "is-dim" : "";
          return (
            <button
              key={option}
              type="button"
              className={`option ${look}`}
              disabled={settled}
              onClick={() => {
                setChosen(index);
                if (index === item.answerIndex) onSolved();
              }}
            >
              <b>{String.fromCharCode(65 + index)}</b>
              <span><Rich>{option}</Rich></span>
            </button>
          );
        })}
      </div>
      <p className={styles.verdict} role="status">
        {right
          ? "Correct. Compare your working with the solution."
          : chosen !== null && !solution
            ? "Not yet. Try again, or use the hint."
            : ""}
      </p>
      {hint && <p className="tip"><strong>Hint:</strong> <Rich>{item.hint}</Rich></p>}
      {solution && <WorkLines lines={item.solution} />}
      <div className={styles.actions}>
        {!hint && !settled && <button type="button" className="chip" onClick={() => setHint(true)}>Show a hint</button>}
        {!solution && <button type="button" className="chip" onClick={() => setSolution(true)}>Show the solution</button>}
      </div>
    </article>
  );
}
