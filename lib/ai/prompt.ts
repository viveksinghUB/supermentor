import { getRichChapter } from "@/lib/chapters";
import { pageText } from "@/lib/chapters/text";
import type { TopicPack, TutorState } from "@/lib/types";
import type { Prompt } from "./model";

export type Turn = { role: "student" | "mentor"; text: string };
export type Ask = "question" | "explain" | "summarize";

const MAX_TURNS = 8;
const MAX_TURN_LENGTH = 1500;

/** How every AI answer is laid out, so that components/chapter/Rich.tsx can draw it. */
export const FORMAT = `Format
- Plain text only: no headings, tables, LaTeX, code blocks or links.
- You may use **bold** for a key term, and lines that start with "• " for a list.
- Write maths with × and ÷, a fraction as [[top|bottom]], a power as x^{2}, a subscript as H_{2}O and a square root as \\r{2}.`;

/** The conversation as AI hosts expect it: the two sides take turns, starting with the student. */
export function toMessages(history: Turn[], question: string): Prompt["messages"] {
  const messages: Prompt["messages"] = [];
  const turns: Turn[] = [...history.slice(-MAX_TURNS), { role: "student", text: question }];
  for (const turn of turns) {
    const role = turn.role === "student" ? "user" : "assistant";
    const content = turn.text.slice(0, turn.role === "student" ? 2000 : MAX_TURN_LENGTH);
    const last = messages.at(-1);
    if (last?.role === role) last.content += `\n\n${content}`;
    else if (last || role === "user") messages.push({ role, content });
  }
  return messages;
}

function notes(pack: TopicPack, hindi: boolean) {
  const rich = getRichChapter(pack.id, hindi ? "hi" : "en");
  const parts = [
    ...pack.beats.map((beat, index) => `Step ${index + 1}: ${beat.title}\n${beat.text}`),
    ...pack.followUps.map((item) => item.text),
    `Common mix-ups:\n${pack.repairs.map((item) => `${item.title}: ${item.mixup}`).join("\n")}`,
    `Exam tip: ${pack.examTip}`,
  ];
  if (rich) {
    parts.push(
      `Formulas:\n${rich.formulas.map((item) => `${item.label}: ${item.formula}`).join("\n")}`,
      `Recap:\n${rich.recap.join("\n")}`,
      `Where marks are lost:\n${rich.examTips.join("\n")}`,
    );
  }
  return parts.join("\n\n");
}

/** Where this student is. Kept apart from the rules and notes, which are the same for everyone on the chapter. */
function position(pack: TopicPack, state: TutorState) {
  const step = pack.beats[Math.min(Math.max(Math.trunc(state.lessonStep) || 0, 0), pack.beats.length - 1)];
  const repair = pack.repairs.find((item) => item.concept === state.repairConcept);
  const page = pageText(pack.id, state.reading);
  if (page) {
    return `The student is reading the chapter as a book. "This page" means the text below, which is on the pages they have open.
If they ask about a quick check question on it, help them think and give a hint first. Give the answer only if they ask for it or have already tried.

Open pages
${page}`;
  }
  return `The student is looking at the step "${step.title}".${repair ? ` They are repairing a weak idea: ${repair.title}.` : ""}`;
}

function instructions(pack: TopicPack, hindi: boolean) {
  return `You are SuperMentor, an AI tutor: a patient tutor for a Class ${pack.classLevel} CBSE student in India.
The chapter is ${pack.subject}, Chapter ${pack.chapter}: ${pack.chapterName}. The topic is ${pack.topic}.
The students are 13 to 18 years old, so keep every answer suitable for a school.

How to answer
- Answer the question that was asked, first. Then give the reason. Use one everyday example if it helps.
- Keep it under 150 words unless the student asks for more. Use short sentences and words a school student knows.
- Keep to the CBSE syllabus and NCERT terms. Trust the chapter notes below over your memory.
- For a sum, show each step with units and end with the answer.
- If you are not sure, say so. Never make up a fact, a marks scheme or a page number.
- If the question is not about school study, say in one line that you help with this chapter, and suggest a question about it.
- If the student seems upset or unsafe, be kind and ask them to talk to a parent, a teacher or another adult they trust.
- Do not ask for personal details, and do not repeat any the student gives.

Language
- Reply in the language of the student's latest message. Reply in Hindi (Devanagari) to Hindi, and in simple Hinglish to Hindi typed in English letters.
- The student reads the chapter in ${hindi ? "Hindi" : "English"}. Use that language when you explain a step, summarize, or answer a ready-made question such as "Why does this happen?".
- In Hindi, use NCERT Hindi terms, with the English term in brackets the first time.

${FORMAT}

Chapter notes
${notes(pack, hindi)}`;
}

/** Everything the model sees for one turn. */
export function buildMessages(options: {
  pack: TopicPack;
  state: TutorState;
  history: Turn[];
  ask: Ask;
  text: string;
  /** The student reads the chapter in Hindi. */
  hindi: boolean;
}): Prompt {
  const { pack, state, ask } = options;
  const step = pack.beats[Math.min(Math.max(Math.trunc(state.lessonStep) || 0, 0), pack.beats.length - 1)];
  const asked =
    ask === "explain"
      ? state.reading?.length
        ? "Explain the pages I have open, in a fresh way, with one everyday example."
        : `Explain the step "${step.title}" in full, in a fresh way, with one everyday example.`
      : ask === "summarize"
        ? "Summarize this chapter as 5 to 7 short points I can revise from, then give one exam tip."
        : options.text;
  // The app's own questions are in English, which would otherwise pull the answer into English.
  const readyMade = ask !== "question" || asked.trim() === "Why does this happen?";
  const question = readyMade ? `${asked} Answer in ${options.hindi ? "Hindi (Devanagari)" : "English"}.` : asked;

  return { stable: instructions(pack, options.hindi), student: position(pack, state), messages: toMessages(options.history, question) };
}
