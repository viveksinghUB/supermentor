"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { saveMine } from "@/lib/breakdown/mine";
import type { Problem } from "@/lib/breakdown/types";
import styles from "./breakdown.module.css";

type Reply = { problem?: Problem; wrongAnswers?: string[]; refusal?: string; unsure?: string; error?: string };

async function call(body: unknown): Promise<Reply> {
  const response = await fetch("/api/breakdown/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return (await response.json()) as Reply;
}

/** Lets a student add their own problem. The AI writes it out, then solves it again to check the answer. */
export function AddProblem() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [stage, setStage] = useState("");
  const [trouble, setTrouble] = useState("");

  async function add(event: FormEvent) {
    event.preventDefault();
    if (stage || !text.trim()) return;
    setTrouble("");
    try {
      let last: Reply = {};
      // If the two solutions disagree, one fresh start often settles it.
      for (const again of [false, true]) {
        setStage(again ? "The two answers differed. Solving it afresh…" : "Breaking it into parts…");
        last = await call({ text });
        if (!last.problem) break;
        setStage("Solving it again to check the answer…");
        last = await call({ problem: last.problem, wrongAnswers: last.wrongAnswers });
        if (last.problem) {
          if (!saveMine(last.problem)) {
            last = { error: "This browser can't save the problem. Check its storage or private mode, then try again." };
            break;
          }
          router.push(`/breakdown/mine?id=${last.problem.id}`);
          return;
        }
        if (!last.unsure) break;
      }
      setTrouble(last.refusal ?? last.unsure ?? last.error ?? "That didn't work. Try again in a moment.");
    } catch {
      setTrouble("That didn't work. Check your connection and try again.");
    }
    setStage("");
  }

  return (
    <form className={`card ${styles.add}`} onSubmit={add}>
      <label htmlFor="own-problem">Add your own problem</label>
      <p className="muted">Type any maths, physics or chemistry problem from Class 9 to 12. You get it in parts, with practice.</p>
      <textarea
        id="own-problem"
        rows={3}
        maxLength={1500}
        value={text}
        disabled={stage !== ""}
        onChange={(event) => setText(event.target.value)}
        placeholder="A ball is thrown straight up at 20 m/s. How high does it go? Take g = 10 m/s²."
      />
      <div className={styles.addFoot}>
        <button type="submit" className="btn btn-primary" disabled={stage !== "" || !text.trim()}>
          {stage ? "Working…" : "Break it down"}
        </button>
        <p role="status">{stage ? `${stage} This can take a minute or two.` : trouble}</p>
      </div>
    </form>
  );
}
