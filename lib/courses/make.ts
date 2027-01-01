import type { PDFDocumentProxy } from "pdfjs-dist";
import { drawPages } from "./pictures";
import type { CoursePart, Draft, PagePicture, Plan } from "./types";

/** Wide enough to read a chapter's outline, and wide enough to read its formulas. */
const LOOK_WIDTH = 760;
const READ_WIDTH = 1060;

/** A reason in words for the student. */
export class Trouble extends Error {}

type Reply = { plan?: Plan; refusal?: string; draft?: Draft; part?: CoursePart; unsure?: boolean; error?: string };

async function call(body: Record<string, unknown> & { pages: PagePicture[] }, signal: AbortSignal): Promise<Reply> {
  const response = await fetch("/api/course", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  const reply = (await response.json().catch(() => ({ error: "The AI took too long. Try again." }))) as Reply;
  // A used-up limit or a refused request won't change on a second try, so it is told apart from a slip.
  if ([400, 401, 413, 429, 503].includes(response.status)) throw new Trouble(reply.error ?? "That didn't work. Try again.");
  return reply;
}

export async function makePlan(doc: PDFDocumentProxy, from: number, to: number, signal: AbortSignal): Promise<Plan> {
  const reply = await call({ step: "plan", pages: await drawPages(doc, from, to, LOOK_WIDTH) }, signal);
  if (!reply.plan) throw new Trouble(reply.refusal ?? reply.error ?? "That didn't work. Try again.");
  return reply.plan;
}

/** Writes one part and has it checked. A part that fails gets one fresh start. */
export async function makePart(
  doc: PDFDocumentProxy,
  plan: Plan,
  index: number,
  onStage: (stage: "writing" | "checking") => void,
  signal: AbortSignal,
): Promise<CoursePart> {
  const pages = await drawPages(doc, plan.parts[index].from, plan.parts[index].to, READ_WIDTH);
  let why = "";
  for (let tries = 0; tries < 2; tries += 1) {
    onStage("writing");
    const { draft, error } = await call({ step: "write", plan, index, pages }, signal);
    if (!draft) {
      why = error ?? "";
      continue;
    }
    onStage("checking");
    const checked = await call({ step: "check", draft, pages }, signal);
    if (checked.part) return checked.part;
    why = checked.unsure ? "The check found too many doubtful points." : (checked.error ?? "");
  }
  throw new Trouble(why || "That didn't work. Try again.");
}
