import { fail, fields, list, text as tidyText, type Fields } from "@/lib/breakdown/own";
import type { Block, CalloutTone, Check, Lang, RichChapter, Section } from "@/lib/chapters/types";
import { MOST_PART_PAGES, MOST_PARTS, type Course, type CoursePart, type Draft, type Plan, type PlanPart } from "./types";

const TONES: CalloutTone[] = ["life", "why", "mistake", "exam", "activity"];

/** In JSON, a model's \r{2} for a square root can arrive as a carriage return and {2}. */
export function text(value: unknown, most: number, what: string) {
  return tidyText(typeof value === "string" ? value.replace(/\r\{/g, "\\r{") : value, most, what);
}

export function whole(value: unknown, least: number, most: number, what: string) {
  return typeof value === "number" && Number.isInteger(value) && value >= least && value <= most ? value : fail(what);
}

/** Keeps the items that can be read. One bad block should not cost the whole part. */
export function readable<T>(value: unknown, most: number, read: (item: unknown) => T): T[] {
  if (!Array.isArray(value)) return [];
  return value.slice(0, most).flatMap((item) => {
    try {
      return [read(item)];
    } catch {
      return [];
    }
  });
}

export const line = (value: unknown) => text(value, 900, "line");
const short = (value: unknown) => text(value, 160, "short text");

function diagram(item: Fields): Block {
  const caption = text(item.caption, 300, "caption");
  if (item.kind === "graph") {
    const graph = fields(item.graph, "graph");
    const points = list(graph.points, 2, 12, "points", (point) => {
      const [x, y] = Array.isArray(point) ? point.map(Number) : [];
      return Number.isFinite(x) && Number.isFinite(y) ? ([x, y] as [number, number]) : fail("point");
    });
    if (new Set(points.map(([x]) => x)).size < 2) fail("points");
    return { type: "diagram", kind: "graph", caption, graph: { x: short(graph.x), y: short(graph.y), points } };
  }
  return {
    type: "diagram",
    kind: item.kind === "flow" || item.kind === "cycle" ? item.kind : fail("diagram"),
    caption,
    stages: list(item.stages, 2, 7, "stages", (stage) => text(stage, 200, "stage")),
  };
}

/** Reads one block. Built-in figures are left out, because a course can't name one that fits it. */
export function readBlock(value: unknown): Block {
  const item = fields(value, "block");
  switch (item.type) {
    case "text":
      return { type: "text", body: list(item.body, 1, 8, "text", line) };
    case "formula":
      return {
        type: "formula",
        lines: list(item.lines, 1, 6, "formula", (row) => text(row, 300, "formula")),
        ...(item.note ? { note: text(item.note, 300, "note") } : {}),
      };
    case "callout":
      return {
        type: "callout",
        tone: TONES.find((tone) => tone === item.tone) ?? fail("tone"),
        title: short(item.title),
        body: list(item.body, 1, 6, "callout", line),
      };
    case "list":
      return { type: "list", ordered: item.ordered === true, items: list(item.items, 2, 12, "list", line) };
    case "terms":
      return {
        type: "terms",
        items: list(item.items, 1, 12, "terms", (entry) => {
          const { term, meaning } = fields(entry, "term");
          return { term: short(term), meaning: text(meaning, 500, "meaning") };
        }),
      };
    case "table": {
      const head = list(item.head, 2, 5, "table", short);
      return {
        type: "table",
        caption: text(item.caption, 200, "caption"),
        head,
        rows: list(item.rows, 1, 12, "table", (row) => list(row, head.length, head.length, "row", (cell) => text(cell, 300, "cell"))),
      };
    }
    case "diagram":
      return diagram(item);
    case "worked":
      return {
        type: "worked",
        title: short(item.title),
        question: text(item.question, 1200, "question"),
        steps: list(item.steps, 1, 10, "steps", (step) => {
          const { say, work } = fields(step, "step");
          return { say: text(say, 500, "step"), ...(work ? { work: text(work, 400, "work") } : {}) };
        }),
        answer: text(item.answer, 400, "answer"),
      };
    default:
      return fail("block type");
  }
}

export function readCheck(value: unknown): Check {
  const item = fields(value, "check");
  const options = list(item.options, 4, 4, "options", (option) => text(option, 300, "option"));
  if (new Set(options).size !== 4) fail("options");
  const answerIndex = whole(item.answerIndex, 0, 3, "answer");
  const traps: Record<number, string> = {};
  for (const [key, trap] of Object.entries(item.traps ? fields(item.traps, "traps") : {})) {
    if (["0", "1", "2", "3"].includes(key) && typeof trap === "string" && trap.trim()) traps[Number(key)] = text(trap, 500, "trap");
  }
  return { prompt: text(item.prompt, 1000, "prompt"), options, answerIndex, why: text(item.why, 600, "why"), traps };
}

function readSection(value: unknown): Section {
  const item = fields(value, "section");
  const pages = list(item.pages, 2, 2, "pages", (page) => whole(page, 1, 9999, "page"));
  return {
    id: /^part-\d$/.test(String(item.id)) ? String(item.id) : fail("id"),
    title: short(item.title),
    goal: text(item.goal, 300, "goal"),
    minutes: whole(item.minutes, 1, 60, "minutes"),
    pages: [pages[0], pages[1]],
    blocks: list(item.blocks, 1, 20, "blocks", readBlock),
    checks: list(item.checks, 1, 4, "checks", readCheck),
  };
}

export function readFormula(value: unknown) {
  const item = fields(value, "formula");
  return { label: short(item.label), formula: text(item.formula, 300, "formula") };
}

export function readPart(value: unknown): CoursePart {
  const item = fields(value, "part");
  return {
    section: readSection(item.section),
    formulas: list(item.formulas, 0, 8, "formulas", readFormula),
    recap: list(item.recap, 0, 4, "recap", line),
    examTips: list(item.examTips, 0, 2, "tips", line),
    test: list(item.test, 0, 4, "test", readCheck),
  };
}

export function readDraft(value: unknown): Draft | undefined {
  try {
    const part = readPart(value);
    const slips = list((value as Fields).slips, 0, 3, "slips", (row) => list(row, 3, 3, "slips", (slip) => text(slip, 400, "slip")));
    const worked = part.section.blocks.filter((block) => block.type === "worked").length;
    return worked === slips.length ? { ...part, slips } : undefined;
  } catch {
    return undefined;
  }
}

function readLang(value: unknown): Lang {
  return value === "hi" ? "hi" : "en";
}

/** Reads a plan and keeps each part inside the pages that were sent. */
export function readPlan(value: unknown, first: number, last: number): Plan {
  const item = fields(value, "plan");
  const parts = list(item.parts, 1, MOST_PARTS, "parts", (entry): PlanPart => {
    const part = fields(entry, "part");
    const from = Math.min(Math.max(whole(part.from, 0, 9999, "page"), first), last);
    const to = Math.min(Math.max(whole(part.to, 0, 9999, "page"), from), last, from + MOST_PART_PAGES - 1);
    return { title: short(part.title), goal: text(part.goal, 300, "goal"), covers: text(part.covers, 900, "covers"), from, to };
  });
  const level = whole(item.classLevel, 0, 12, "class");
  return {
    title: short(item.title),
    subject: text(item.subject, 60, "subject"),
    classLevel: level >= 6 ? level : 0,
    lang: readLang(item.lang),
    tagline: text(item.tagline, 300, "tagline"),
    parts,
  };
}

/** A course kept in this browser. Undefined if it is not one the page can draw. */
export function readCourse(value: unknown): Course | undefined {
  try {
    const item = fields(value, "course");
    const rich = fields(item.rich, "chapter");
    const id = text(item.id, 60, "id");
    const chapter: RichChapter = {
      id,
      tagline: text(rich.tagline, 300, "tagline"),
      hero: "",
      name: short(rich.name),
      sections: list(rich.sections, 1, MOST_PARTS, "sections", readSection),
      formulas: list(rich.formulas, 0, 40, "formulas", readFormula),
      recap: list(rich.recap, 0, 24, "recap", line),
      examTips: list(rich.examTips, 0, 12, "tips", line),
    };
    return {
      id,
      subject: text(item.subject, 60, "subject"),
      classLevel: whole(item.classLevel, 0, 12, "class"),
      lang: readLang(item.lang),
      made: Number(item.made) || 0,
      rich: chapter,
      test: list(item.test, 0, 10, "test", readCheck),
    };
  } catch {
    return undefined;
  }
}

/** One of each, by the text that names it. Two parts often teach the same formula. */
function once<T>(items: T[], name: (item: T) => string) {
  return [...new Map(items.map((item) => [name(item).toLowerCase(), item] as const)).values()];
}

/** Takes up to ten test questions, one from each part in turn, so that every part is tested. */
function pickTest(parts: CoursePart[]) {
  const rounds = [0, 1, 2, 3].flatMap((round) => parts.flatMap((part) => part.test[round] ?? []));
  return once(rounds, (check) => check.prompt).slice(0, 10);
}

export function toCourse(plan: Plan, parts: CoursePart[]): Course {
  const id = `course-${crypto.randomUUID()}`;
  return {
    id,
    subject: plan.subject,
    classLevel: plan.classLevel,
    lang: plan.lang,
    made: Date.now(),
    rich: {
      id,
      name: plan.title,
      tagline: plan.tagline,
      hero: "",
      sections: parts.map((part) => part.section),
      formulas: once(parts.flatMap((part) => part.formulas), (item) => item.label),
      recap: once(parts.flatMap((part) => part.recap), (item) => item),
      examTips: once(parts.flatMap((part) => part.examTips), (item) => item),
    },
    test: pickTest(parts),
  };
}
