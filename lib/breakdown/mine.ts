import { readOwnProblem } from "./own";
import type { Problem } from "./types";

const KEY = "supermentor.my-problems";
const MOST = 30;

/** Problems this student added, newest first. They are kept only in this browser. */
export function readMine(): Problem[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? saved.flatMap((item) => readOwnProblem(item) ?? []) : [];
  } catch {
    return [];
  }
}

function write(problems: Problem[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(problems));
    return true;
  } catch {
    return false; // Storage is full or blocked.
  }
}

/** False if this browser can't keep it. */
export function saveMine(problem: Problem) {
  return write([problem, ...readMine()].slice(0, MOST));
}

export function removeMine(id: string) {
  write(readMine().filter((problem) => problem.id !== id));
}
