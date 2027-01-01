"use client";

import { useState } from "react";
import type { Block, CalloutTone, Check } from "@/lib/chapters/types";
import { Figure } from "./figures";
import { Rich } from "./Rich";
import styles from "./chapter.module.css";

const TONES: Record<CalloutTone, string> = {
  life: "In real life",
  why: "Why it works",
  mistake: "Common mistake",
  exam: "In the exam",
  activity: "Try it at home",
};

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return block.body.map((line) => <p key={line}><Rich>{line}</Rich></p>);
    case "figure":
      return (
        <figure className={styles.figure}>
          <Figure id={block.id} />
          <figcaption><Rich>{block.caption}</Rich></figcaption>
        </figure>
      );
    case "formula":
      return (
        <div className={styles.formula}>
          {block.lines.map((line) => <p key={line}><Rich>{line}</Rich></p>)}
          {block.note && <small><Rich>{block.note}</Rich></small>}
        </div>
      );
    case "callout":
      return (
        <aside className={styles.callout} data-tone={block.tone}>
          <p className={styles.calloutTag}>{TONES[block.tone]}</p>
          <h3>{block.title}</h3>
          {block.body.map((line) => <p key={line}><Rich>{line}</Rich></p>)}
        </aside>
      );
    case "list": {
      const items = block.items.map((item) => <li key={item}><Rich>{item}</Rich></li>);
      return block.ordered ? <ol className={styles.list}>{items}</ol> : <ul className={styles.list}>{items}</ul>;
    }
    case "terms":
      return (
        <dl className={styles.terms}>
          {block.items.map((item) => (
            <div key={item.term}>
              <dt><Rich>{item.term}</Rich></dt>
              <dd><Rich>{item.meaning}</Rich></dd>
            </div>
          ))}
        </dl>
      );
    case "table":
      return (
        <div className={styles.tableWrap} tabIndex={0} role="region" aria-label={block.caption}>
          <table>
            <caption>{block.caption}</caption>
            <thead>
              <tr>{block.head.map((cell) => <th key={cell} scope="col"><Rich>{cell}</Rich></th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) =>
                    index === 0
                      ? <th key={index} scope="row"><Rich>{cell}</Rich></th>
                      : <td key={index}><Rich>{cell}</Rich></td>,
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "worked":
      return <Worked block={block} />;
  }
}

function Worked({ block }: { block: Extract<Block, { type: "worked" }> }) {
  const [shown, setShown] = useState(0);
  const done = shown >= block.steps.length;
  return (
    <section className={styles.worked}>
      <p className={styles.calloutTag}>Worked example</p>
      <h3>{block.title}</h3>
      <p><Rich>{block.question}</Rich></p>
      {block.figure && <Figure id={block.figure} />}
      <ol aria-live="polite">
        {block.steps.slice(0, shown).map((step) => (
          <li key={step.say}>
            <Rich>{step.say}</Rich>
            {step.work && <p className={styles.work}><Rich>{step.work}</Rich></p>}
          </li>
        ))}
      </ol>
      {done ? (
        <p className={styles.answer}><strong>Answer:</strong> <Rich>{block.answer}</Rich></p>
      ) : (
        <div className={styles.row}>
          <button type="button" className="btn btn-primary" onClick={() => setShown(shown + 1)}>
            {shown === 0 ? "Show the first step" : "Show the next step"}
          </button>
          <button type="button" className="btn btn-outline" onClick={() => setShown(block.steps.length)}>
            Show all
          </button>
        </div>
      )}
    </section>
  );
}

export function QuickCheck({ checks }: { checks: Check[] }) {
  return (
    <section className={styles.checks} aria-labelledby="quick-check">
      <h3 id="quick-check">Quick check</h3>
      {checks.map((check, index) => <CheckCard key={check.prompt} check={check} number={index + 1} />)}
    </section>
  );
}

function CheckCard({ check, number }: { check: Check; number: number }) {
  const [chosen, setChosen] = useState<number | null>(null);
  const right = chosen === check.answerIndex;
  return (
    <div className={styles.check}>
      <p><strong>{number}.</strong> <Rich>{check.prompt}</Rich></p>
      <div className={styles.options}>
        {check.options.map((option, index) => (
          <button
            key={option}
            type="button"
            disabled={right}
            aria-pressed={chosen === index}
            data-state={chosen === index ? (right ? "right" : "wrong") : undefined}
            onClick={() => setChosen(index)}
          >
            <span aria-hidden="true">{String.fromCharCode(65 + index)}</span>
            <span><Rich>{option}</Rich></span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {chosen !== null && (
          <p className={styles.verdict} data-state={right ? "right" : "wrong"}>
            <strong>{right ? "Correct. " : "Not yet. "}</strong>
            <Rich>{right ? check.why : check.traps?.[chosen] ?? "Look at the picture above again, then try another option."}</Rich>
          </p>
        )}
      </div>
    </div>
  );
}
