import { MATHS_PROBLEMS } from "./maths";
import { PHYSICS_PROBLEMS } from "./physics";
import type { Line, Problem } from "./types";

export const PROBLEMS: Problem[] = [...MATHS_PROBLEMS, ...PHYSICS_PROBLEMS];
export const PROBLEM_SUBJECTS = ["Mathematics", "Physics"] as const;

export function getProblem(id: string) {
  return PROBLEMS.find((problem) => problem.id === id);
}

export function problemsFor(subject: string) {
  return PROBLEMS.filter((problem) => problem.subject === subject);
}

/** A line of working as plain text, for the AI and for the tutor's prepared answers. */
export function lineText(line: Line): string {
  if (typeof line === "string") return line;
  const open = line.bars ? "|" : "[";
  const close = line.bars ? "|" : "]";
  return [line.before, `${open}${line.rows.map((row) => row.join(", ")).join("; ")}${close}`, line.after]
    .filter(Boolean)
    .join(" ");
}
