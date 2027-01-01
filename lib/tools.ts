import type { ChapterRef } from "./types";

export type ToolId =
  | "explainer"
  | "flashcards"
  | "formulas"
  | "quiz"
  | "rapid"
  | "bank"
  | "stats"
  | "marking"
  | "breakdown"
  | "course"
  | "all";

export type Tool = {
  id: ToolId;
  name: string;
  /** Short line for the home tiles. */
  short: string;
  /** Longer line for the Study Tools page. */
  long: string;
  group: "learn" | "practice";
  /** Tools without a page of their own ask for a chapter first. */
  page?: string;
};

export const TOOLS: Tool[] = [
  {
    id: "explainer",
    name: "Concept Explainer",
    short: "Watch any idea drawn on the board",
    long: "Pick a topic and your tutor draws it on the board, step by step, with notes beside it.",
    group: "learn",
  },
  {
    id: "formulas",
    name: "Formula sheet",
    short: "Every formula on one page",
    long: "Every formula in the chapter on one page, with units and a solved example.",
    group: "learn",
  },
  {
    id: "breakdown",
    name: "Problem breakdown",
    short: "Solve hard sums one part at a time",
    long: "Hard problems cut into small parts, with similar ones to practise. Add your own too.",
    group: "learn",
    page: "/breakdown",
  },
  {
    id: "course",
    name: "Course from a PDF",
    short: "Turn your own chapter into a lesson",
    long: "Open a chapter or paper you have as a PDF and get lessons, quick checks and a test from it.",
    group: "learn",
    page: "/courses",
  },
  {
    id: "stats",
    name: "Question stats",
    short: "See what board papers ask most",
    long: "See which topics board papers ask most, so you know what to revise first.",
    group: "learn",
    page: "/stats",
  },
  {
    id: "flashcards",
    name: "Flashcards",
    short: "Flip, recall and repeat",
    long: "Flip through cards to learn and remember the key ideas of a chapter.",
    group: "practice",
  },
  {
    id: "quiz",
    name: "Quiz me",
    short: "Test yourself, chapter by chapter",
    long: "Answer a chapter test and see exactly which ideas to repair.",
    group: "practice",
  },
  {
    id: "rapid",
    name: "Rapid Fire",
    short: "Beat the clock with quick questions",
    long: "Quick questions against the clock: fast answers, fast feedback.",
    group: "practice",
  },
  {
    id: "bank",
    name: "Question bank",
    short: "Read questions, then reveal answers",
    long: "Read every question for a chapter and reveal the answer when you are ready.",
    group: "practice",
  },
  {
    id: "marking",
    name: "Answer marking",
    short: "See how answers earn marks",
    long: "Write a Class 9 answer in your own words, then reveal how each mark is earned.",
    group: "practice",
    page: "/marking",
  },
];

/** The tools offered under the home chat box. The rest are one tap away in Study Tools. */
export function homeTools(classLevel: number): Tool[] {
  const ids: ToolId[] =
    classLevel === 12
      ? ["breakdown", "explainer", "flashcards", "quiz"]
      : ["explainer", "flashcards", "quiz", "formulas"];
  return ids.map(toolById).filter((tool): tool is Tool => Boolean(tool));
}

export function toolById(id: ToolId) {
  return TOOLS.find((tool) => tool.id === id);
}

/** Where a tool opens for one chapter. `step` is the topic inside the chapter. */
export function toolHref(id: ToolId, chapter: ChapterRef, packId: string, step = 0): string {
  const subject = encodeURIComponent(chapter.subject);
  if (id === "flashcards") return `/tools/flashcards?topic=${packId}`;
  if (id === "formulas") return `/tools/formulas?topic=${packId}`;
  if (id === "rapid") return `/tools/rapid-fire?topic=${packId}`;
  if (id === "bank") return `/bank?topic=${packId}`;
  if (id === "quiz") {
    return chapter.classLevel <= 10
      ? `/practise/${chapter.classLevel}/${subject}/${chapter.number}`
      : `/session?topic=${packId}&path=seen`;
  }
  return `/session?topic=${packId}&step=${step}`;
}
