import type { Check, Lang, RichChapter, Section } from "@/lib/chapters/types";

/** The most pages one course may cover, and the most in one part. */
export const MOST_PAGES = 30;
export const MOST_PART_PAGES = 8;
export const MOST_PARTS = 6;

/** One PDF page as a picture. */
export type PagePicture = { page: number; jpeg: string };

export type PlanPart = { title: string; goal: string; covers: string; from: number; to: number };

/** What the AI decides after looking through all the pages. */
export type Plan = {
  title: string;
  subject: string;
  /** 0 when the pages are not for one school class. */
  classLevel: number;
  lang: Lang;
  tagline: string;
  parts: PlanPart[];
};

/** One finished part, with what it adds to the revision page and the test. */
export type CoursePart = {
  section: Section;
  formulas: RichChapter["formulas"];
  recap: string[];
  examTips: string[];
  test: Check[];
};

/** A part that has not been checked yet. `slips` holds the wrong answers for each worked example, in order. */
export type Draft = CoursePart & { slips: string[][] };

export type Course = {
  id: string;
  subject: string;
  classLevel: number;
  lang: Lang;
  /** When it was made, in milliseconds. */
  made: number;
  rich: RichChapter;
  test: Check[];
};
