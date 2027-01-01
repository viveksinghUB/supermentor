export type Lang = "en" | "hi";

/**
 * Content for a full chapter reader. This folder holds words and numbers only;
 * the look lives in components/chapter.
 *
 * Strings marked "rich" accept a small markup, drawn by components/chapter/Rich.tsx:
 *   **bold**   *italic*   [[top|bottom]] fraction   ^{sup}   _{sub}   \r{x} square root
 */
export type Check = {
  prompt: string;
  options: string[];
  answerIndex: number;
  /** Shown after any answer. */
  why: string;
  /** Shown when that wrong option is chosen, to name the mix-up. Keyed by option index. */
  traps?: Record<number, string>;
};

export type CalloutTone = "life" | "why" | "mistake" | "exam" | "activity";

export type Block =
  | { type: "text"; body: string[] }
  | { type: "figure"; id: string; caption: string }
  | { type: "formula"; lines: string[]; note?: string }
  | { type: "callout"; tone: CalloutTone; title: string; body: string[] }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "terms"; items: { term: string; meaning: string }[] }
  | {
      /** Drawn by components/chapter/Diagram.tsx from plain data, for chapters without hand-built figures. */
      type: "diagram";
      kind: "flow" | "cycle" | "graph";
      caption: string;
      /** The stages of a flow or a cycle. */
      stages?: string[];
      /** The line on a graph. */
      graph?: { x: string; y: string; points: [number, number][] };
    }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | {
      type: "worked";
      title: string;
      question: string;
      figure?: string;
      steps: { say: string; work?: string }[];
      answer: string;
    };

export type Section = {
  id: string;
  title: string;
  /** "By the end you can…" */
  goal: string;
  minutes: number;
  /** The pages of the student's own PDF that this part comes from. */
  pages?: [from: number, to: number];
  blocks: Block[];
  checks: Check[];
};

export type RichChapter = {
  /** Same id as the chapter's TopicPack, so tests and progress line up. */
  id: string;
  /** Chapter and subject names, when they differ from lib/curriculum.ts. */
  name?: string;
  subjectName?: string;
  tagline: string;
  hero: string;
  sections: Section[];
  formulas: { label: string; formula: string }[];
  recap: string[];
  examTips: string[];
  /** The official textbook chapter this follows. A course from a student's PDF has none. */
  book?: { label: string; url: string };
};
