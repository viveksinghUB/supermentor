import { NextResponse } from "next/server";
import { requireIdentity } from "../../../cursor/identity";
import { getPack } from "@/lib/packs";
import { applyStudentTurn, choosePath, initialState } from "@/lib/tutor";
import type { Familiarity, TutorState } from "@/lib/types";

const WINDOW_MS = 60_000;
const MAX_TURNS = 40;
const hits = new Map<string, number[]>();

function allowTurn(viewer: string) {
  const now = Date.now();
  const recent = (hits.get(viewer) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_TURNS) {
    hits.set(viewer, recent);
    return false;
  }
  recent.push(now);
  hits.set(viewer, recent);
  return true;
}

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}

export async function POST(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  if (!allowTurn(identity.sub)) {
    return json({ error: "Please wait a moment before asking again." }, 429);
  }

  let raw = "";
  try {
    raw = await request.text();
  } catch {
    return json({ error: "Send a JSON body." }, 400);
  }
  if (raw.length > 8000) {
    return json({ error: "That message is too long." }, 413);
  }

  let body: {
    text?: string;
    topicId?: string;
    state?: TutorState;
    earlierSession?: boolean;
    override?: Familiarity | null;
    repair?: string | null;
  };

  try {
    body = JSON.parse(raw) as typeof body;
  } catch {
    return json({ error: "Send a JSON body." }, 400);
  }

  const topicId = body.topicId || body.state?.topicId || "c10-05";
  if (!getPack(topicId)) {
    return json({ error: "Unknown topic." }, 400);
  }

  const text = typeof body.text === "string" ? body.text.slice(0, 2000) : "";
  const state = body.state?.topicId === topicId ? body.state : initialState(topicId);
  const earlierSession = Boolean(body.earlierSession);
  const override = body.override === "new" || body.override === "seen" ? body.override : null;
  const repair = typeof body.repair === "string" ? body.repair.slice(0, 80) : null;

  const reply = override
    ? choosePath(state, override, earlierSession)
    : applyStudentTurn(state, text, { earlierSession, repair });

  return json(reply);
}
