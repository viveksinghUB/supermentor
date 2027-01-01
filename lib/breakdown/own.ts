import { tidyAnswer } from "@/lib/ai/tidy";
import type { Line, Part, PracticeProblem, Problem } from "./types";

const SUBJECTS = ["Mathematics", "Physics", "Chemistry"] as const;

/** Thrown away by `fail` when a problem from the AI or the browser is not the right shape. */
export function fail(what: string): never {
  throw new Error(`Bad problem: ${what}`);
}

export function text(value: unknown, most: number, what: string) {
  const clean = typeof value === "string" ? tidyAnswer(value).trim() : "";
  return clean && clean.length <= most ? clean : fail(what);
}

export function list<T>(value: unknown, least: number, most: number, what: string, read: (item: unknown) => T): T[] {
  return Array.isArray(value) && value.length >= least && value.length <= most ? value.map(read) : fail(what);
}

export type Fields = Record<string, unknown>;
export function fields(value: unknown, what: string): Fields {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Fields) : fail(what);
}

function line(value: unknown): Line {
  if (typeof value === "string") return text(value, 400, "line");
  const item = fields(value, "line");
  const before = typeof item.before === "string" && item.before.trim() ? text(item.before, 200, "line") : undefined;
  return {
    before,
    rows: list(item.rows, 1, 5, "matrix", (row) => list(row, 1, 5, "matrix row", (cell) => text(String(cell), 40, "cell"))),
    bars: item.bars === true,
  };
}

function part(value: unknown): Part {
  const item = fields(value, "part");
  return {
    title: text(item.title, 120, "part title"),
    work: list(item.work, 1, 10, "work", line),
    why: text(item.why, 600, "why"),
    smaller: list(item.smaller, 1, 8, "smaller steps", (move) => text(move, 400, "smaller step")),
  };
}

function practice(value: unknown): PracticeProblem {
  const item = fields(value, "practice");
  const options = list(item.options, 4, 4, "options", (option) => text(option, 200, "option"));
  const answerIndex = item.answerIndex as number;
  if (new Set(options).size !== 4 || ![0, 1, 2, 3].includes(answerIndex)) fail("options");
  return {
    question: text(item.question, 1200, "practice question"),
    options,
    answerIndex,
    hint: text(item.hint, 400, "hint"),
    solution: list(item.solution, 1, 12, "practice solution", line),
  };
}

/** Reads a problem that a student added. Undefined if it is not one the page can draw. */
export function readOwnProblem(value: unknown): Problem | undefined {
  try {
    const item = fields(value, "problem");
    return {
      id: text(item.id, 60, "id"),
      own: true,
      subject: SUBJECTS.find((name) => name === item.subject) ?? fail("subject"),
      classLevel: [9, 10, 11, 12].find((level) => level === item.classLevel) ?? fail("class"),
      chapterName: text(item.chapterName, 120, "topic"),
      title: text(item.title, 120, "title"),
      question: text(item.question, 2000, "question"),
      given: list(item.given, 1, 10, "given", (given) => text(given, 300, "given")),
      find: text(item.find, 400, "find"),
      parts: list(item.parts, 2, 7, "parts", part),
      answer: text(item.answer, 400, "answer"),
      practice: list(item.practice, 0, 2, "practice", practice),
    };
  } catch {
    return undefined;
  }
}
