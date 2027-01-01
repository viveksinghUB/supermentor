import { NextResponse } from "next/server";
import { allowGuess, allowPost, allowTap, visitorOf } from "@/lib/ai/limits";
import { act, ForumError, getThread, listRows, reviewQueue } from "@/lib/forum/core";
import { forumSetup, moderatorCookie, personFrom, sharedStore } from "@/lib/forum/server";
import type { ForumAction } from "@/lib/forum/types";

function reply(body: unknown, status = 200, cookies: string[] = []) {
  const response = NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
  for (const value of cookies) response.headers.append("Set-Cookie", value);
  return response;
}

function failed(error: unknown, cookies: string[]) {
  if (error instanceof ForumError) return reply({ error: error.message }, error.status, cookies);
  console.error("Forum request failed:", error instanceof Error ? error.message : "unknown");
  return reply({ error: "The forum is not answering right now. Please try again in a minute." }, 503, cookies);
}

const NOT_SHARED = "This copy has no shared forum yet.";

export async function GET(request: Request) {
  if (!forumSetup().shared) return reply({ error: NOT_SHARED }, 404);
  const { me, cookies } = personFrom(request);
  const params = new URL(request.url).searchParams;
  try {
    if (params.has("review")) {
      if (!me.moderator) return reply({ error: "Enter the moderator code." }, 403, cookies);
      return reply({ threads: await reviewQueue(sharedStore) }, 200, cookies);
    }
    const id = params.get("id");
    if (id !== null) return reply({ name: me.name, thread: await getThread(sharedStore, me, id) }, 200, cookies);
    return reply({ name: me.name, rows: params.has("me") ? [] : await listRows(sharedStore) }, 200, cookies);
  } catch (error) {
    return failed(error, cookies);
  }
}

export async function POST(request: Request) {
  if (!forumSetup().shared) return reply({ error: NOT_SHARED }, 404);
  // A form on another site cannot send JSON without asking first, so this keeps other sites from posting as a student.
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply({ error: "Send JSON." }, 415);
  const { me, cookies } = personFrom(request);
  const visitor = visitorOf(request);
  const input = (await request.json().catch(() => null)) as (ForumAction | { action: "moderate"; code: unknown }) | null;
  if (!input || typeof input !== "object") return reply({ error: "Something was missing. Please try again." }, 400, cookies);

  if (input.action === "moderate") {
    if (!allowGuess(`moderator:${visitor}`)) return reply({ error: "Too many tries. Please wait 10 minutes." }, 429, cookies);
    const pass = moderatorCookie(request, input.code);
    if (!pass) return reply({ error: "That code is not right. Check it and try again." }, 401, cookies);
    return reply({ ok: true }, 200, [...cookies, pass]);
  }

  const posting = input.action === "ask" || input.action === "answer";
  if (posting ? !allowPost(me.id, visitor) : !allowTap(visitor)) {
    return reply({ error: "That was a lot at once. Please wait a few minutes, then try again." }, 429, cookies);
  }
  try {
    return reply(await act(sharedStore, me, input), 200, cookies);
  } catch (error) {
    return failed(error, cookies);
  }
}
