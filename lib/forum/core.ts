import { lengthProblem, problemWith } from "./rules";
import { SAMPLES } from "./samples";
import {
  FORUM_CLASSES,
  FORUM_SUBJECTS,
  REPORT_REASONS,
  type ActionResult,
  type Fields,
  type ForumAction,
  type ForumStore,
  type Person,
  type PostView,
  type Row,
  type StoredPost,
  type StoredQuestion,
  type ThreadView,
} from "./types";

/**
 * The forum's rules, used by the server with the shared database and by the browser with its own storage.
 *
 * Fields of one question:
 *   q                 the question            a:<post>            an answer
 *   v:<post>:<person> 1 or -1                 r:<post>:<person>   the reason for a report
 *   k:<post>          reports a moderator has already looked at
 *   x:<post>          a sample post that was taken down          best   the answer that helped
 * Each person writes only their own fields, so two votes at once cannot overwrite each other.
 */
const HIDE_AFTER = 2;
const MOST_ANSWERS = 200;
const ID = /^[a-z0-9-]{1,40}$/;

export class ForumError extends Error {
  constructor(message: string, readonly status = 400) {
    super(message);
  }
}

type Post = Omit<StoredPost, "owner"> & { owner: string; sample: boolean; likes: number; dislikes: number };
type Thread = { about: Pick<StoredQuestion, "title" | "classLevel" | "subject">; question: Post; answers: Post[]; best: string };

const sampleById = new Map(SAMPLES.map((sample) => [sample.question.id, sample]));

function load(id: string, fields: Fields): Thread | null {
  const sample = sampleById.get(id);
  const answers: Post[] = [];
  for (const [key, value] of Object.entries(fields)) {
    if (key.startsWith("a:")) answers.push({ ...(JSON.parse(value) as StoredPost), sample: false, likes: 0, dislikes: 0 });
  }
  if (sample) {
    if (fields[`x:${id}`]) return null;
    const extra = { at: 0, owner: "", sample: true };
    for (const answer of sample.answers) if (!fields[`x:${answer.id}`]) answers.push({ ...answer, ...extra });
    return { about: sample.question, question: { ...sample.question, ...extra }, answers, best: sample.best ?? "" };
  }
  if (!fields.q) return null;
  const question = JSON.parse(fields.q) as StoredQuestion;
  return { about: question, question: { ...question, sample: false, likes: 0, dislikes: 0 }, answers, best: fields.best ?? "" };
}

function view(post: Post, fields: Fields, best: string, me: Person): PostView {
  const votes = `v:${post.id}:`;
  const reported = `r:${post.id}:`;
  let { likes, dislikes } = post;
  const reports: string[] = [];
  for (const [key, value] of Object.entries(fields)) {
    if (key.startsWith(votes)) {
      if (value === "1") likes += 1;
      else dislikes += 1;
    } else if (key.startsWith(reported)) reports.push(value);
  }
  const fresh = reports.length - Number(fields[`k:${post.id}`] ?? 0);
  const state = fresh >= HIDE_AFTER ? "checking" : fields[reported + me.id] ? "reported" : "shown";
  const open = state === "shown" || me.moderator === true;
  return {
    id: post.id,
    by: open ? post.by : "",
    at: post.at,
    body: open ? post.body : "",
    likes,
    dislikes,
    myVote: fields[votes + me.id] === "1" ? 1 : fields[votes + me.id] === "-1" ? -1 : 0,
    mine: me.id !== "" && post.owner === me.id,
    sample: post.sample,
    best: post.id === best,
    state,
    reports: me.moderator && fresh > 0 ? reports : [],
  };
}

function viewThread(id: string, fields: Fields, me: Person): ThreadView | null {
  const thread = load(id, fields);
  if (!thread) return null;
  const question = view(thread.question, fields, "", me);
  const open = question.state === "shown" || me.moderator === true;
  const score = (post: PostView) => (post.best ? 1e6 : 0) + post.likes - post.dislikes;
  return {
    id,
    title: open ? thread.about.title : "",
    classLevel: thread.about.classLevel,
    subject: thread.about.subject,
    question,
    answers: open
      ? thread.answers.map((post) => view(post, fields, thread.best, me)).sort((a, b) => score(b) - score(a) || a.at - b.at)
      : [],
    moderator: me.moderator === true,
  };
}

const NOBODY: Person = { id: "", name: "", moderator: true };

function rowFor(id: string, fields: Fields): Row | null {
  const thread = viewThread(id, fields, NOBODY);
  if (!thread) return null;
  const { question, answers } = thread;
  const live = answers.filter((answer) => answer.state === "shown");
  const text = question.body.replace(/\s+/g, " ");
  return {
    id,
    title: thread.title,
    excerpt: text.length > 170 ? `${text.slice(0, 168).trimEnd()}…` : text,
    classLevel: thread.classLevel,
    subject: thread.subject,
    by: question.by,
    at: question.at,
    sample: question.sample,
    likes: question.likes,
    dislikes: question.dislikes,
    answers: live.length,
    solved: live.some((answer) => answer.best),
    hidden: question.state !== "shown",
    reported: [question, ...answers].filter((post) => post.reports.length > 0).length,
  };
}

const GONE = JSON.stringify({ gone: true });

/** Every question, newest first, with the samples after the real ones. */
async function allRows(store: ForumStore): Promise<Row[]> {
  const saved = await store.list();
  const rows = Object.values(saved)
    .filter((row) => row !== GONE)
    .map((row) => JSON.parse(row) as Row);
  for (const sample of SAMPLES) {
    const row = saved[sample.question.id] ? null : rowFor(sample.question.id, {});
    if (row) rows.push(row);
  }
  const order = SAMPLES.map((sample) => sample.question.id);
  return rows.sort((a, b) => b.at - a.at || order.indexOf(a.id) - order.indexOf(b.id));
}

export async function listRows(store: ForumStore): Promise<Row[]> {
  return (await allRows(store)).filter((row) => !row.hidden).map((row) => ({ ...row, reported: 0 }));
}

/** Threads with a report nobody has looked at yet. */
export async function reviewQueue(store: ForumStore): Promise<ThreadView[]> {
  const waiting = (await allRows(store)).filter((row) => row.reported > 0);
  const threads = await Promise.all(waiting.map(async (row) => viewThread(row.id, await store.read(row.id), NOBODY)));
  return threads.filter((thread) => thread !== null);
}

export async function getThread(store: ForumStore, me: Person, id: string): Promise<ThreadView | null> {
  return ID.test(id) ? viewThread(id, await store.read(id), me) : null;
}

/** Reads the question back after a change, so the list and the reply both show what was really saved. */
async function settle(store: ForumStore, me: Person, id: string): Promise<ActionResult> {
  const fields = await store.read(id);
  const row = rowFor(id, fields);
  if (row) await store.setRow(id, JSON.stringify(row));
  else if (sampleById.has(id)) await store.setRow(id, GONE);
  else {
    await store.drop(id);
    await store.setRow(id, null);
  }
  return { id, thread: viewThread(id, fields, me) };
}

function newId() {
  const random = crypto.getRandomValues(new Uint32Array(2));
  return Date.now().toString(36) + random[0].toString(36) + random[1].toString(36);
}

function text(value: unknown, kind: "title" | "question" | "answer") {
  if (typeof value !== "string") throw new ForumError("Something was missing. Please try again.");
  const clean = value.replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  const problem = lengthProblem(kind, clean) ?? problemWith(clean);
  if (problem) throw new ForumError(problem);
  return clean;
}

export async function act(store: ForumStore, me: Person, input: ForumAction): Promise<ActionResult> {
  if (input.action === "ask") {
    const title = text(input.title, "title").replace(/\s+/g, " ");
    const body = text(input.body, "question");
    if (!FORUM_CLASSES.some((level) => level === input.classLevel) || !FORUM_SUBJECTS.some((name) => name === input.subject)) {
      throw new ForumError("Choose a class and a subject.");
    }
    const id = newId();
    const question: StoredQuestion = {
      id, at: Date.now(), by: me.name, owner: me.id, title, body, classLevel: input.classLevel, subject: input.subject,
    };
    await store.write(id, { q: JSON.stringify(question) });
    return settle(store, me, id);
  }

  const id = input.id;
  const fields = typeof id === "string" && ID.test(id) ? await store.read(id) : {};
  const thread = typeof id === "string" ? load(id, fields) : null;
  if (!thread) throw new ForumError("This question is no longer here.", 404);
  const current = viewThread(id, fields, me);

  if (input.action === "answer") {
    if (current?.question.state !== "shown") throw new ForumError("This question is closed while it is checked.", 403);
    if (thread.answers.length >= MOST_ANSWERS) throw new ForumError("This question has all the answers it can hold.");
    const post: StoredPost = { id: newId(), at: Date.now(), by: me.name, owner: me.id, body: text(input.body, "answer") };
    await store.write(id, { [`a:${post.id}`]: JSON.stringify(post) });
    return settle(store, me, id);
  }

  const post = [thread.question, ...thread.answers].find((item) => item.id === input.post);
  if (!post) throw new ForumError("This post is no longer here.", 404);
  const mine = post.owner !== "" && post.owner === me.id;

  switch (input.action) {
    case "vote": {
      if (mine) throw new ForumError("You cannot like or dislike your own post.", 403);
      const key = `v:${post.id}:${me.id}`;
      if (input.value === 1 || input.value === -1) await store.write(id, { [key]: String(input.value) });
      else await store.write(id, {}, [key]);
      break;
    }
    case "best":
      if (thread.question.owner === "" || thread.question.owner !== me.id) {
        throw new ForumError("Only the student who asked can choose the answer that helped.", 403);
      }
      if (post === thread.question) throw new ForumError("Choose one of the answers.");
      if (thread.best === post.id) await store.write(id, {}, ["best"]);
      else await store.write(id, { best: post.id });
      break;
    case "report":
      if (mine) throw new ForumError("This is your own post. You can delete it instead.", 403);
      if (!REPORT_REASONS.some((reason) => reason === input.reason)) throw new ForumError("Choose a reason.");
      await store.write(id, { [`r:${post.id}:${me.id}`]: input.reason });
      break;
    case "keep": {
      if (!me.moderator) throw new ForumError("Only a moderator can do this.", 403);
      const seen = Object.keys(fields).filter((key) => key.startsWith(`r:${post.id}:`)).length;
      await store.write(id, { [`k:${post.id}`]: String(seen) });
      break;
    }
    case "delete": {
      if (!mine && !me.moderator) throw new ForumError("You can delete only your own posts.", 403);
      if (post.sample) await store.write(id, { [`x:${post.id}`]: "1" });
      else if (post === thread.question) await store.drop(id);
      else {
        const about = new RegExp(`^[vrk]:${post.id}(:|$)`);
        const extra = Object.keys(fields).filter((key) => about.test(key));
        if (thread.best === post.id) extra.push("best");
        await store.write(id, {}, [`a:${post.id}`, ...extra]);
      }
      break;
    }
    default:
      throw new ForumError("That is not something the forum can do.");
  }
  return settle(store, me, id);
}
