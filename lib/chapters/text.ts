import { getRichChapter } from "./index";
import type { Block, RichChapter } from "./types";

/** A rich string as plain text, for the tutor and for messages. */
export function plain(text: string): string {
  return text
    .replace(/\[\[(.+?)\|(.+?)\]\]/g, (_, top: string, bottom: string) => [top, bottom].map((part) => (/^[\w.°*]+$/.test(part) ? part : `(${part})`)).join("/"))
    .replace(/\\r\{([^}]*)\}/g, "√($1)")
    .replace(/\^\{([^}]*)\}/g, "^$1")
    .replace(/_\{([^}]*)\}/g, "$1")
    .replace(/\*+/g, "");
}

function blockText(block: Block): string {
  switch (block.type) {
    case "text": return block.body.join("\n");
    case "figure": return `Picture: ${block.caption}`;
    case "formula": return [...block.lines, block.note ?? ""].join("\n");
    case "callout": return `${block.title}\n${block.body.join("\n")}`;
    case "list": return block.items.join("\n");
    case "terms": return block.items.map((item) => `${item.term}: ${item.meaning}`).join("\n");
    case "table": return [block.caption, block.head.join(" | "), ...block.rows.map((row) => row.join(" | "))].join("\n");
    case "worked":
      return [`Worked example: ${block.title}`, block.question, ...block.steps.map((step) => `${step.say} ${step.work ?? ""}`), `Answer: ${block.answer}`].join("\n");
    default: return "";
  }
}

/** One piece of a page, by the key the book gives it: "ratios.2.0" is in block 2, "ratios.c1" is the second quick check. */
function pieceText(rich: RichChapter, key: string): { id: string; text: string } | null {
  const [part, piece] = key.split(".");
  if (part === "revise") return { id: part, text: `Revision page. Formulas:\n${rich.formulas.map((item) => `${item.label}: ${item.formula}`).join("\n")}` };
  const section = rich.sections.find((item) => item.id === part);
  if (!section) return null;
  if (piece === undefined) return { id: part, text: `Part: ${section.title}` };
  if (piece.startsWith("c")) {
    const check = section.checks[Number(piece.slice(1))];
    return check ? { id: `${part}.${piece}`, text: `Quick check question: ${check.prompt}\nOptions: ${check.options.join("; ")}` } : null;
  }
  const block = section.blocks[Number(piece)];
  return block ? { id: `${part}.${piece}`, text: blockText(block) } : null;
}

const MAX_PIECES = 60;
const MAX_TEXT = 5000;

/** What is printed on the open pages. The browser sends only keys, so the words always come from the chapter itself. */
export function pageText(chapterId: string, keys: unknown): string {
  const rich = getRichChapter(chapterId);
  if (!rich || !Array.isArray(keys)) return "";
  const pieces = new Map<string, string>();
  for (const key of keys.slice(0, MAX_PIECES)) {
    const piece = typeof key === "string" ? pieceText(rich, key) : null;
    if (piece) pieces.set(piece.id, piece.text);
  }
  return plain([...pieces.values()].join("\n\n")).slice(0, MAX_TEXT);
}
