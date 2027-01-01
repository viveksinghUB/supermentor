export type Familiarity = "new" | "seen";

export type DecisionSource =
  | "student-said"
  | "earlier-session"
  | "first-visit"
  | "student-override";

export type SessionPhase =
  | "awaiting-start"
  | "confirm-path"
  | "mcq"
  | "explaining"
  | "repair"
  | "ready";

export type McqItem = {
  id: string;
  concept: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  why: string;
};

export type ShortItem = {
  id: string;
  concept: string;
  prompt: string;
  answers: string[];
  why: string;
  derivation?: string;
};

export type UnitItem =
  | ({ kind: "mcq" } & McqItem)
  | ({ kind: "short" } & ShortItem);

export type McqResult = {
  questionId: string;
  concept: string;
  chosenIndex: number;
  correct: boolean;
};

export type ChatMessage = {
  id: string;
  role: "student" | "mentor" | "system";
  text: string;
  /** Written by the AI, so it may hold the small markup that Rich draws. */
  ai?: boolean;
};

export type DecisionRecord = {
  familiarity: Familiarity;
  source: DecisionSource;
  explanation: string;
};

export type LessonBeat = {
  title: string;
  viz: string;
  text: string;
};

export type FollowUp = {
  keys: string[];
  viz: string;
  text: string;
};

export type Repair = {
  concept: string;
  title: string;
  viz: string;
  text: string;
  mixup: string;
  check: McqItem;
};

export type TopicPack = {
  id: string;
  classLevel: 9 | 10 | 11 | 12;
  subject: string;
  chapter: number;
  chapterName: string;
  topic: string;
  depth: "full" | "open" | "senior";
  examTip: string;
  vizKind: string;
  beats: LessonBeat[];
  mcqs: McqItem[];
  repairs: Repair[];
  followUps: FollowUp[];
  unitTest: UnitItem[];
};

export type TutorState = {
  topicId: string;
  phase: SessionPhase;
  familiarity: Familiarity | null;
  decision: DecisionRecord | null;
  mcqIndex: number;
  mcqResults: McqResult[];
  weakConcepts: string[];
  lessonStep: number;
  /** Keys of the pieces on the open book pages, when the student is reading. */
  reading?: string[];
  viz: string;
  repairConcept: string | null;
  repairChecked: boolean;
};

export type TutorReply = {
  messages: Omit<ChatMessage, "id">[];
  state: TutorState;
  suggestions: string[];
  /** True when the student asked something, so the AI may answer in place of the prepared text. */
  open?: boolean;
};

export type ChapterRef = {
  classLevel: 9 | 10 | 11 | 12;
  subject: string;
  number: number;
  name: string;
  unit: string;
  topicId: string;
  depth: "full" | "open" | "senior";
};
