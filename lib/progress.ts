import { findChapter } from "./curriculum";
import { getPack } from "./packs";

const KEY = "supermentor.work.v2";

export type SessionRecord = {
  id: string;
  at: string;
  classLevel: number;
  subject: string;
  chapter: number;
  chapterName: string;
  topic: string;
  topicId: string;
  kind: "explain" | "check" | "repair";
  score?: number;
  total?: number;
};

export type TestRecord = {
  id: string;
  at: string;
  classLevel: number;
  subject: string;
  chapter: number;
  chapterName: string;
  topicId: string;
  score: number;
  total: number;
  missed: { prompt: string; concept: string; given: string; answer: string; why: string }[];
};

export type WeakSpot = {
  id: string;
  topicId: string;
  concept: string;
  title: string;
  mixup: string;
  classLevel: number;
  subject: string;
  chapter: number;
  chapterName: string;
  steady: boolean;
};

export type WorkStore = {
  classLevel: number;
  last?: { classLevel: number; subject: string; chapter: number; chapterName: string; topicId: string };
  sessions: SessionRecord[];
  tests: TestRecord[];
  weak: WeakSpot[];
};

const empty = (): WorkStore => ({
  classLevel: 10,
  sessions: [],
  tests: [],
  weak: [],
});

export function readWork(): WorkStore {
  if (typeof window === "undefined") return empty();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty();
    return { ...empty(), ...(JSON.parse(raw) as WorkStore) };
  } catch {
    return empty();
  }
}

function writeWork(store: WorkStore) {
  window.localStorage.setItem(KEY, JSON.stringify(store));
}

export function setClassLevel(classLevel: number) {
  const store = readWork();
  store.classLevel = classLevel;
  writeWork(store);
}

export function rememberChapter(entry: WorkStore["last"]) {
  const store = readWork();
  store.last = entry;
  if (entry) store.classLevel = entry.classLevel;
  writeWork(store);
}

export function hasTopicSession(topicId: string): boolean {
  return readWork().sessions.some((session) => session.topicId === topicId);
}

export function addSession(session: Omit<SessionRecord, "id" | "at">) {
  const store = readWork();
  store.sessions.unshift({
    ...session,
    id: `${Date.now()}`,
    at: new Date().toISOString(),
  });
  store.sessions = store.sessions.slice(0, 30);
  const chapter = findChapter(session.classLevel, session.subject, session.chapter);
  if (chapter) {
    store.last = {
      classLevel: session.classLevel,
      subject: session.subject,
      chapter: session.chapter,
      chapterName: session.chapterName,
      topicId: session.topicId,
    };
  }
  writeWork(store);
}

export function addWeakSpots(spots: WeakSpot[]) {
  const store = readWork();
  for (const spot of spots) {
    const existing = store.weak.find((item) => item.id === spot.id);
    if (existing) existing.steady = false;
    else store.weak.unshift(spot);
  }
  writeWork(store);
}

export function markSteady(id: string) {
  const store = readWork();
  const spot = store.weak.find((item) => item.id === id);
  if (spot) spot.steady = true;
  writeWork(store);
}

export function addTest(test: Omit<TestRecord, "id" | "at">) {
  const store = readWork();
  store.tests.unshift({ ...test, id: `${Date.now()}`, at: new Date().toISOString() });
  writeWork(store);
  const pack = getPack(test.topicId);
  if (pack) {
    addWeakSpots(
      test.missed.map((miss) => {
        const repair = pack.repairs.find((item) => item.concept === miss.concept);
        return {
          id: `${test.topicId}:${miss.concept}`,
          topicId: test.topicId,
          concept: miss.concept,
          title: repair?.title ?? miss.concept,
          mixup: repair?.mixup ?? miss.why,
          classLevel: test.classLevel,
          subject: test.subject,
          chapter: test.chapter,
          chapterName: test.chapterName,
          steady: false,
        };
      }),
    );
  }
}

export function lastChapterTest(classLevel: number, subject: string, chapter: number) {
  return readWork().tests.find(
    (test) => test.classLevel === classLevel && test.subject === subject && test.chapter === chapter,
  );
}

export function chapterStatus(classLevel: number, subject: string, chapter: number) {
  const store = readWork();
  const sessions = store.sessions.filter(
    (session) => session.classLevel === classLevel && session.subject === subject && session.chapter === chapter,
  );
  const tests = store.tests.filter(
    (test) => test.classLevel === classLevel && test.subject === subject && test.chapter === chapter,
  );
  if (sessions.length === 0 && tests.length === 0) return { label: "Not started", percent: 0 };
  let percent = 0;
  if (sessions.some((session) => session.kind === "explain")) percent += 40;
  if (sessions.some((session) => session.kind === "check" || session.kind === "repair")) percent += 25;
  const last = tests[0];
  if (last) percent += Math.round((last.score / last.total) * 35);
  else if (sessions.length > 0) percent += 10;
  const label = last ? `Last score ${last.score}/${last.total}` : "In progress";
  return { label, percent: Math.min(100, percent) };
}

export function weekSessionCount(): number {
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  return readWork().sessions.filter((session) => new Date(session.at).getTime() >= weekAgo).length;
}
