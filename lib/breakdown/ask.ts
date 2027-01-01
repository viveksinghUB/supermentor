import { FORMAT, toMessages, type Turn } from "@/lib/ai/prompt";
import type { Prompt } from "@/lib/ai/model";
import { lineText } from "./index";
import type { PracticeProblem, Problem } from "./types";

/** What the student pressed, or "question" for words they typed. */
export const BREAKDOWN_ASKS = ["problem", "part", "smaller", "solution", "hint", "question"] as const;
export type BreakdownAsk = (typeof BREAKDOWN_ASKS)[number];

/** What the student is looking at: a part of the worked solution, or a practice problem. */
export type Place = { part: number; practice: number | null };

function practiceText(item: PracticeProblem) {
  return [
    item.question,
    `Options: ${item.options.map((option, index) => `${String.fromCharCode(65 + index)}. ${option}`).join("; ")}`,
    `Right option: ${String.fromCharCode(65 + item.answerIndex)}`,
    `Hint: ${item.hint}`,
    `Solution:\n${item.solution.map(lineText).join("\n")}`,
  ].join("\n");
}

function instructions(problem: Problem) {
  return `You are SuperMentor, an AI tutor: a patient ${problem.subject} tutor for a Class ${problem.classLevel ?? 12} CBSE student in India.
The student is working through one problem that is already solved below, part by part.
The students are 13 to 18 years old, so keep every answer suitable for a school.

How to answer
- Answer what was asked, first. Then give the reason.
- When asked to break something down, number the moves 1, 2, 3. Make one small move in each, and say why it is made.
${
    problem.own
      ? "- The student added this problem and an AI solved it, so the solution below may be wrong. If you find a mistake in it, say so plainly and show the right working."
      : "- The solution below has been checked. Keep to its numbers, signs and method. If the student's working differs, find the exact line where it goes wrong."
  }
- If the student asks for another method, give it, and make sure it reaches the same answer.
- On a practice problem, guide with a hint or the next move. Give the whole solution only if the student asks for it.
- If the student pastes a different school maths or science problem, break it into parts in the same way, and ask them to check your arithmetic.
- Keep it under 200 words unless the student asks for more. Use short sentences.
- If you are not sure, say so. Never make up a fact, a marks scheme or a page number.
- If the question is not about school study, say in one line that you help with this problem.
- If the student seems upset or unsafe, be kind and ask them to talk to a parent, a teacher or another adult they trust.
- Do not ask for personal details, and do not repeat any the student gives.

Language
- Reply in the language of the student's latest message. Reply in Hindi (Devanagari) to Hindi, and in simple Hinglish to Hindi typed in English letters.
- In Hindi, use NCERT Hindi terms, with the English term in brackets the first time.

${FORMAT}

Problem (${problem.subject}, ${problem.chapterName})
${problem.question}
Given: ${problem.given.join("; ")}
Find: ${problem.find}

Solution
${problem.parts
  .map(
    (part, index) =>
      `Part ${index + 1}: ${part.title}\n${part.work.map(lineText).join("\n")}\nWhy: ${part.why}\nSmaller moves: ${part.smaller.join(" ")}`,
  )
  .join("\n\n")}
Answer: ${problem.answer}

${problem.practice.map((item, index) => `Practice problem ${index + 1}\n${practiceText(item)}`).join("\n\n")}`;
}

function placeText(problem: Problem, place: Place) {
  return place.practice === null
    ? `The student is looking at part ${place.part + 1}, "${problem.parts[place.part].title}".`
    : `The student is trying practice problem ${place.practice + 1}.`;
}

function request(problem: Problem, ask: BreakdownAsk, place: Place, text: string) {
  const part = problem.parts[place.part];
  const on = place.practice === null ? `part ${place.part + 1}, "${part.title}"` : `practice problem ${place.practice + 1}`;
  switch (ask) {
    case "problem":
      return "Break the problem down for me before I solve it: what is given, what is asked, which idea links them, and the plan in order. Do not work out the numbers yet.";
    case "part":
      return `Explain ${on} in a fresh way, and why it is done.`;
    case "smaller":
      return `I am stuck on ${on}. Break it into the smallest moves, one at a time.`;
    case "solution":
      return "Explain the whole solution from start to end in simple words, with the reason for each part.";
    case "hint":
      return `Give me one hint for ${on}. Do not give the answer.`;
    default:
      return text;
  }
}

/** Everything the model sees for one question about a problem. */
export function breakdownPrompt(options: {
  problem: Problem;
  ask: BreakdownAsk;
  place: Place;
  text: string;
  history: Turn[];
  /** The student reads chapters in Hindi. */
  hindi: boolean;
}): Prompt {
  const { problem, ask, place, text, history, hindi } = options;
  // The buttons send English questions, which would otherwise pull the answer into English.
  const language = ask === "question" ? "" : ` Answer in ${hindi ? "Hindi (Devanagari)" : "English"}.`;
  return {
    stable: instructions(problem),
    student: placeText(problem, place),
    messages: toMessages(history, request(problem, ask, place, text) + language),
  };
}

/** The written explanation that is shown when the AI is off or busy. */
export function preparedAnswer(problem: Problem, ask: BreakdownAsk, place: Place): string {
  const numbered = (items: string[]) => items.map((item, index) => `${index + 1}. ${item}`).join("\n");
  const plan = numbered(problem.parts.map((part) => part.title));
  if (ask === "problem") {
    return `**Given**\n${problem.given.map((item) => `• ${item}`).join("\n")}\n\n**Find**\n${problem.find}\n\n**Plan**\n${plan}`;
  }
  if (ask === "solution") {
    return `${problem.parts.map((part, index) => `**${index + 1}. ${part.title}**\n${part.why}`).join("\n\n")}\n\n**Answer:** ${problem.answer}`;
  }
  if (place.practice !== null) return `Here is a hint. ${problem.practice[place.practice].hint}`;
  const part = problem.parts[place.part];
  if (ask === "hint") return part.why;
  return `**${part.title}**\n${part.why}\n\n${numbered(part.smaller)}`;
}
