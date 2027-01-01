import "server-only";
import { createHash, createHmac, randomUUID } from "node:crypto";
import { same } from "@/lib/access";
import { nameFor } from "./names";
import type { Fields, ForumStore, Person } from "./types";

const STUDENT = "supermentor_student";
const MODERATOR = "supermentor_moderator";

function database() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

function moderatorCode() {
  return (process.env.FORUM_MODERATOR_CODE ?? "").trim();
}

/** Posts are shared only when there is somewhere to keep them and someone who can remove a bad one. */
export function forumSetup() {
  const stored = database() !== null;
  const moderated = moderatorCode() !== "";
  return { stored, moderated, shared: stored && moderated };
}

async function redis<T>(command: string[]): Promise<T> {
  const db = database();
  if (!db) throw new Error("The forum has no database.");
  const response = await fetch(db.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${db.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  const reply = (await response.json().catch(() => ({}))) as { result?: T; error?: string };
  if (!response.ok || reply.error) throw new Error(`Forum database: ${reply.error ?? response.status}`);
  return reply.result as T;
}

const LIST = "forum:list";
const key = (id: string) => `forum:thread:${id}`;

async function hash(name: string): Promise<Fields> {
  const flat = await redis<string[]>(["HGETALL", name]);
  const fields: Fields = {};
  for (let i = 0; i < flat.length; i += 2) fields[flat[i]] = flat[i + 1];
  return fields;
}

export const sharedStore: ForumStore = {
  read: (id) => hash(key(id)),
  async write(id, set, remove = []) {
    const pairs = Object.entries(set).flat();
    if (pairs.length) await redis(["HSET", key(id), ...pairs]);
    if (remove.length) await redis(["HDEL", key(id), ...remove]);
  },
  drop: (id) => redis(["DEL", key(id)]),
  list: () => hash(LIST),
  setRow: (id, row) => redis(row === null ? ["HDEL", LIST, id] : ["HSET", LIST, id, row]),
};

function cookieOf(request: Request, name: string) {
  const all = request.headers.get("cookie") ?? "";
  return all.split(/;\s*/).find((part) => part.startsWith(`${name}=`))?.slice(name.length + 1);
}

function cookie(request: Request, name: string, value: string, seconds: number) {
  const secure = request.headers.get("x-forwarded-proto") === "https" ? "; Secure" : "";
  return `${name}=${value}; Path=/; Max-Age=${seconds}; HttpOnly; SameSite=Lax${secure}`;
}

function moderatorToken() {
  return createHmac("sha256", moderatorCode()).update("supermentor-moderator-v1").digest("hex");
}

/**
 * Who is asking. There are no accounts: a random number in a cookie marks one browser.
 * Only a one-way hash of it is stored, and it is never sent to other students.
 */
export function personFrom(request: Request): { me: Person; cookies: string[] } {
  const known = cookieOf(request, STUDENT);
  const valid = known !== undefined && /^[0-9a-f-]{36}$/.test(known);
  const secret = valid ? known : randomUUID();
  const id = createHash("sha256").update(`forum:${secret}`).digest("hex").slice(0, 24);
  const pass = cookieOf(request, MODERATOR);
  const moderator = moderatorCode() !== "" && pass !== undefined && same(pass, moderatorToken());
  return {
    me: { id, name: nameFor(id), moderator },
    cookies: valid ? [] : [cookie(request, STUDENT, secret, 365 * 24 * 60 * 60)],
  };
}

export function moderatorCookie(request: Request, entered: unknown) {
  if (typeof entered !== "string" || !moderatorCode() || !same(entered.trim(), moderatorCode())) return null;
  return cookie(request, MODERATOR, moderatorToken(), 12 * 60 * 60);
}
