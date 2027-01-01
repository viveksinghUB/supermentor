import { act, ForumError, getThread, listRows } from "./core";
import { nameFor } from "./names";
import type { ActionResult, Fields, ForumAction, ForumStore, Row, ThreadView } from "./types";

const KEY = "supermentor.forum.v1";
const REPORTED = "supermentor.forum.reported.v1";

type Saved = { me: string; threads: Record<string, Fields>; list: Record<string, string> };

function load(): Saved {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY) ?? "null") as Saved | null;
    if (saved?.me && saved.threads && saved.list) return saved;
  } catch {
    // Unreadable storage starts again below.
  }
  const fresh: Saved = { me: crypto.getRandomValues(new Uint32Array(3)).join("-"), threads: {}, list: {} };
  save(fresh);
  return fresh;
}

function save(saved: Saved) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(saved));
  } catch {
    throw new ForumError("This browser is not letting the app save. Turn off private browsing, then try again.");
  }
}

function change(edit: (saved: Saved) => void) {
  const saved = load();
  edit(saved);
  save(saved);
}

/** Keeps posts in this browser only, for a copy of the app that has no shared database. */
const browserStore: ForumStore = {
  read: async (id) => load().threads[id] ?? {},
  write: async (id, set, remove = []) =>
    change((saved) => {
      const fields = { ...saved.threads[id], ...set };
      for (const name of remove) delete fields[name];
      saved.threads[id] = fields;
    }),
  drop: async (id) => change((saved) => void delete saved.threads[id]),
  list: async () => load().list,
  setRow: async (id, row) =>
    change((saved) => {
      if (row === null) delete saved.list[id];
      else saved.list[id] = row;
    }),
};

function browserPerson() {
  const id = load().me;
  return { id, name: nameFor(id) };
}

export async function callForum<T>(query: string, body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api/forum${query}`, body === undefined ? undefined : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ForumError("You seem to be offline. Check your internet, then try again.");
  }
  const reply = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) throw new ForumError(reply.error ?? "Something went wrong. Please try again.", response.status);
  return reply;
}

/** Questions this browser reported, so they leave its list at once. */
function reportedHere(): string[] {
  try {
    return JSON.parse(window.localStorage.getItem(REPORTED) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export async function fetchRows(shared: boolean): Promise<Row[]> {
  const rows = shared ? (await callForum<{ rows: Row[] }>("")).rows : await listRows(browserStore);
  const reported = reportedHere();
  return rows.filter((row) => !reported.includes(row.id));
}

export async function fetchThread(shared: boolean, id: string): Promise<{ name: string; thread: ThreadView | null }> {
  if (shared) return callForum(`?id=${encodeURIComponent(id)}`);
  const me = browserPerson();
  return { name: me.name, thread: await getThread(browserStore, me, id) };
}

export async function fetchName(shared: boolean): Promise<string> {
  return shared ? (await callForum<{ name: string }>("?me")).name : browserPerson().name;
}

export async function sendAction(shared: boolean, input: ForumAction): Promise<ActionResult> {
  const result = shared ? await callForum<ActionResult>("", input) : await act(browserStore, browserPerson(), input);
  if (input.action === "report" && input.post === input.id) {
    try {
      window.localStorage.setItem(REPORTED, JSON.stringify([...new Set([...reportedHere(), input.id])]));
    } catch {
      // The report itself went through. The question only stays in this list.
    }
  }
  return result;
}

export function messageOf(error: unknown) {
  return error instanceof ForumError ? error.message : "Something went wrong. Please try again.";
}
