export const FORUM_SUBJECTS = ["Maths", "Science", "Physics", "Chemistry", "Biology", "Study tips"] as const;
export const FORUM_CLASSES = [9, 10, 11, 12] as const;
export const REPORT_REASONS = [
  "Rude or bullying",
  "Shares private details",
  "Unsafe or not for school",
  "Spam or off topic",
] as const;

/** One question's stored data, as the fields of a Redis hash. The browser keeps the same shape. */
export type Fields = Record<string, string>;

/** Where discussions are kept: the shared database, or this browser. */
export type ForumStore = {
  read(id: string): Promise<Fields>;
  write(id: string, set: Fields, remove?: string[]): Promise<void>;
  drop(id: string): Promise<void>;
  list(): Promise<Record<string, string>>;
  /** Saves the line shown in the question list, or takes it out when it is null. */
  setRow(id: string, row: string | null): Promise<void>;
};

export type Person = { id: string; name: string; moderator?: boolean };

export type StoredPost = { id: string; at: number; by: string; owner: string; body: string };
export type StoredQuestion = StoredPost & { title: string; classLevel: number; subject: string };

export type SamplePost = { id: string; by: string; body: string; likes: number; dislikes: number };
export type SampleThread = {
  question: SamplePost & { title: string; classLevel: number; subject: string };
  answers: SamplePost[];
  best?: string;
};

export type PostView = {
  id: string;
  by: string;
  /** 0 for a sample, which has no date. */
  at: number;
  body: string;
  likes: number;
  dislikes: number;
  myVote: -1 | 0 | 1;
  mine: boolean;
  sample: boolean;
  best: boolean;
  /** "checking" is hidden from everyone until a moderator looks. "reported" is hidden only from the person who reported it. */
  state: "shown" | "checking" | "reported";
  reports: string[];
};

export type ThreadView = {
  id: string;
  title: string;
  classLevel: number;
  subject: string;
  question: PostView;
  answers: PostView[];
  moderator: boolean;
};

export type Row = {
  id: string;
  title: string;
  excerpt: string;
  classLevel: number;
  subject: string;
  by: string;
  at: number;
  sample: boolean;
  likes: number;
  dislikes: number;
  answers: number;
  solved: boolean;
  /** Taken down, or waiting for a moderator. */
  hidden: boolean;
  /** Posts in this thread that a moderator has not looked at since their last report. */
  reported: number;
};

export type ForumAction =
  | { action: "ask"; title: string; body: string; classLevel: number; subject: string }
  | { action: "answer"; id: string; body: string }
  | { action: "vote"; id: string; post: string; value: -1 | 0 | 1 }
  | { action: "best"; id: string; post: string }
  | { action: "report"; id: string; post: string; reason: string }
  | { action: "delete"; id: string; post: string }
  | { action: "keep"; id: string; post: string };

/** `thread` is null once the question itself is gone. */
export type ActionResult = { id: string; thread: ThreadView | null };
