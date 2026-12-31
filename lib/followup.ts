import type { TopicPack } from "./types";

export type FollowUpHit = {
  viz: string;
  text: string;
};

type Passage = {
  viz: string;
  text: string;
  keys: string[];
};

const STOP = new Set([
  "the", "and", "for", "why", "what", "how", "does", "this", "that", "with", "from",
  "about", "please", "tell", "explain", "number", "question", "can", "you", "are",
  "was", "were", "did", "not", "into", "than", "then", "when", "which", "who",
  "whom", "whose", "have", "has", "had", "will", "would", "should", "could",
  "there", "their", "them", "they", "its", "it's", "a", "an", "of", "to", "in",
  "on", "at", "by", "or", "is", "be", "as", "if", "so", "do", "me", "my", "we",
]);

const TOPIC_ANSWERS: Record<string, Array<{ test: (q: string) => boolean; viz: string; text: string }>> = {
  "c10-02": [
    {
      test: (q) =>
        /\b(7|seven)\b/.test(q) ||
        (/\bneutral\b/.test(q) && /\b(ph|scale|water|why|what)\b/.test(q)) ||
        /\bph scale\b/.test(q),
      viz: "detail",
      text:
        "7 is the neutral point on the pH scale.\n\n" +
        "pH measures how many hydrogen ions are in a solution. The scale used in Class 10 runs from 0 to 14. A change of 1 on the scale means a tenfold change in hydrogen-ion concentration, so the numbers stay small and easy to compare.\n\n" +
        "The scale is built around water. At 25°C, pure water has a hydrogen-ion concentration of 10⁻⁷ mol/L. The 7 in that power is why pure water is marked pH 7. Equal amounts of H⁺ and OH⁻ make the solution neutral.\n\n" +
        "Below 7, the solution is acidic: it has more H⁺ than pure water. The farther below 7, the stronger the acid. Acids turn blue litmus red.\n\n" +
        "Above 7, the solution is basic: it has fewer H⁺ and more OH⁻ than pure water. The farther above 7, the stronger the base. Bases turn red litmus blue.",
    },
    {
      test: (q) => /\b(baking soda|nahco3|sodium hydrogencarbonate)\b/.test(q),
      viz: "overview",
      text: "Baking soda is sodium hydrogencarbonate, NaHCO3. It is a salt of a strong base and a weak acid, so its solution is mildly basic. In the kitchen it releases carbon dioxide when heated or mixed with an acid, which is why cakes rise.",
    },
    {
      test: (q) => /\b(zinc|hydrogen gas|metal)\b/.test(q) && /\b(acid|hcl|react|gas)\b/.test(q),
      viz: "overview",
      text: "Many metals displace hydrogen from dilute acids. Zinc and dilute hydrochloric acid give zinc chloride and hydrogen: Zn + 2HCl → ZnCl2 + H2. The hydrogen burns with a pop. Copper does not do this, because copper is below hydrogen in the reactivity series.",
    },
    {
      test: (q) => /\b(carbonate|lime water|carbon dioxide|co2)\b/.test(q),
      viz: "overview",
      text: "An acid reacts with a carbonate or hydrogencarbonate and releases carbon dioxide. Lime water turns milky because the carbon dioxide forms insoluble calcium carbonate.",
    },
    {
      test: (q) => /\b(litmus|indicator)\b/.test(q),
      viz: "overview",
      text: "Taste is not a safe test. Litmus is an indicator. Acids turn blue litmus red. Bases turn red litmus blue. A neutral solution does not change either colour.",
    },
  ],
};

function normalize(text: string) {
  return text.toLowerCase().replace(/[^\w\s+−-]/g, " ").replace(/\s+/g, " ").trim();
}

function tokens(text: string) {
  return normalize(text)
    .split(" ")
    .filter((word) => word.length > 1 && !STOP.has(word));
}

function keyHits(question: string, key: string) {
  const q = normalize(question);
  const needle = normalize(key);
  if (!needle) return false;
  if (/^\d+$/.test(needle)) return new RegExp(`(?:^|\\D)${needle}(?:\\D|$)`).test(q);
  if (needle.length <= 3) return new RegExp(`(?:^|\\s)${needle}(?:\\s|$)`).test(q);
  return q.includes(needle);
}

function passages(pack: TopicPack): Passage[] {
  const items: Passage[] = [];
  for (const item of pack.followUps) {
    items.push({ viz: item.viz, text: item.text, keys: item.keys });
  }
  for (const beat of pack.beats) {
    items.push({ viz: beat.viz, text: `${beat.title}. ${beat.text}`, keys: tokens(beat.title) });
  }
  for (const repair of pack.repairs) {
    items.push({
      viz: repair.viz,
      text: `${repair.title}. ${repair.text}`,
      keys: [repair.concept, ...tokens(repair.title)],
    });
  }
  for (const item of pack.mcqs) {
    items.push({ viz: pack.beats[0]?.viz ?? "overview", text: item.why, keys: [item.concept, ...tokens(item.prompt)] });
  }
  for (const item of pack.unitTest) {
    const why = item.why;
    const prompt = item.prompt;
    items.push({ viz: pack.beats[0]?.viz ?? "overview", text: why, keys: [item.concept, ...tokens(prompt)] });
  }
  return items;
}

function scorePassage(question: string, passage: Passage) {
  const qTokens = tokens(question);
  if (qTokens.length === 0) return 0;
  let score = 0;
  for (const key of passage.keys) {
    if (keyHits(question, key)) score += key.length <= 3 ? 2 : 3;
  }
  const body = normalize(passage.text);
  for (const token of qTokens) {
    if (token.length >= 3 && body.includes(token)) score += token.length >= 6 ? 2 : 1;
  }
  return score;
}

export function answerQuestion(pack: TopicPack, question: string): FollowUpHit | null {
  const q = normalize(question);
  if (!q) return null;

  const dedicated = TOPIC_ANSWERS[pack.id] ?? [];
  for (const item of dedicated) {
    if (item.test(q)) return { viz: item.viz, text: item.text };
  }

  for (const item of pack.followUps) {
    if (item.keys.some((key) => keyHits(q, key))) {
      return { viz: item.viz, text: item.text };
    }
  }

  let best: Passage | null = null;
  let bestScore = 0;
  for (const passage of passages(pack)) {
    const score = scorePassage(q, passage);
    if (score > bestScore) {
      best = passage;
      bestScore = score;
    }
  }
  if (best && bestScore >= 3) {
    return { viz: best.viz, text: best.text };
  }
  return null;
}

export function unmatchedReply(pack: TopicPack, question: string) {
  const names = pack.beats.map((beat) => beat.title).join("; ");
  return (
    `I can answer a question about ${pack.topic} if you name the idea.\n\n` +
    `You asked: ${question.trim()}\n\n` +
    `The notes for this chapter cover: ${names}. ` +
    `Ask about one of those ideas, or name a term such as a formula, a gas, or a number from the chapter.`
  );
}
