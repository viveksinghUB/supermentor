import type { UnitItem } from "./types";

export function normalise(value: string): string {
  return value
    .toLowerCase()
    .replace(/[−–—]/g, "-")
    .replace(/[^a-z0-9+\-/=. ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function markItem(item: UnitItem, given: string): boolean {
  if (!given.trim()) return false;
  if (item.kind === "mcq") {
    const letter = given.trim().toUpperCase();
    if (/^[A-D]$/.test(letter)) return letter.charCodeAt(0) - 65 === item.answerIndex;
    return normalise(given) === normalise(item.options[item.answerIndex]);
  }
  const answer = normalise(given);
  return item.answers.some((accepted) => normalise(accepted) === answer || answer.includes(normalise(accepted)));
}

export function correctText(item: UnitItem): string {
  if (item.kind === "mcq") return item.options[item.answerIndex];
  return item.answers[0];
}
