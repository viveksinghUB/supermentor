/** One line of working. A matrix is drawn as a grid; `bars` draws it as a determinant. */
export type Line = string | { before?: string; rows: string[][]; bars?: boolean; after?: string };

export type Part = {
  title: string;
  work: Line[];
  /** The reason for this part, in a sentence or two. */
  why: string;
  /** The same part cut into smaller moves, for a student who is stuck on it. */
  smaller: string[];
};

export type PracticeProblem = {
  question: string;
  options: string[];
  answerIndex: number;
  hint: string;
  solution: Line[];
};

export type Problem = {
  id: string;
  subject: "Mathematics" | "Physics" | "Chemistry";
  /** Ready-made problems are for Class 12. */
  classLevel?: number;
  /** Chapter in the NCERT book. A student's own problem has only a topic name. */
  chapter?: number;
  chapterName: string;
  title: string;
  question: string;
  given: string[];
  find: string;
  parts: Part[];
  answer: string;
  practice: PracticeProblem[];
  /** Added by the student and worked out by the AI, so nobody has checked it. */
  own?: boolean;
};
