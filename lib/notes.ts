import type { LessonBeat } from "./types";

export type LessonNotes = {
  title: string;
  bullets: string[];
  example: string;
};

function sentences(text: string) {
  return text
    .replace(/\n+/g, " ")
    .split(/(?<=[.?!])\s+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 12);
}

function exampleScore(text: string) {
  let score = 0;
  if (/\b(for example|such as|e\.g\.|example)\b/i.test(text)) score += 6;
  if (/\b(iodine|litmus|glucose|starch|tooth|zinc|stomata|hydrogen|oxygen|yeast|xylem)\b/i.test(text)) score += 4;
  if (/\d|→|->|pH/.test(text)) score += 2;
  if (/\b(tells you the idea|why this|this idea)\b/i.test(text)) score -= 5;
  return score;
}

function shorten(text: string) {
  if (text.length <= 160) return text;
  const cut = text.slice(0, 157);
  const space = cut.lastIndexOf(" ");
  return `${(space > 80 ? cut.slice(0, space) : cut).trim()}…`;
}

export function notesForBeat(beat: LessonBeat | undefined, topic: string): LessonNotes {
  if (!beat) {
    return { title: topic, bullets: [], example: "" };
  }
  const parts = sentences(beat.text);
  const ranked = [...parts].sort((a, b) => exampleScore(b) - exampleScore(a));
  const exampleSource = ranked[0] ?? beat.text;
  const bullets = parts
    .filter((part) => part !== exampleSource)
    .slice(0, 3)
    .map(shorten);
  if (bullets.length === 0 && parts[0]) bullets.push(shorten(parts[0]));
  const example = exampleSource.replace(/^(for example|e\.g\.)[,:]?\s*/i, "");
  return {
    title: beat.title,
    bullets,
    example: shorten(example),
  };
}
