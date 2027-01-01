import type { DecisionRecord, Familiarity } from "./types";

const NEW_PATTERNS = [
  /\bi(?:'m| am) new\b/,
  /\bfirst time\b/,
  /\bnever (?:studied|seen|learnt|learned)\b/,
  /\bhaven'?t (?:studied|seen|learnt|learned)\b/,
  /\bdo(?:n't| not) know (?:this|it)\b/,
  /\bteach me from (?:the )?start\b/,
  /\bexplain from (?:the )?beginning\b/,
];

const SEEN_PATTERNS = [
  /\bi(?:'ve| have) (?:already )?(?:studied|seen|learnt|learned|read)\b/,
  /\balready (?:studied|seen|know|learnt|learned)\b/,
  /\bi know (?:this|it)\b/,
  /\brevision\b/,
  /\bcheck what i remember\b/,
  /\bseen (?:this|it) before\b/,
  /\bstudied (?:this|it) (?:in class|before|last)\b/,
];

export function detectStatedFamiliarity(text: string): Familiarity | null {
  const q = text.toLowerCase();
  const saysNew = NEW_PATTERNS.some((pattern) => pattern.test(q));
  const saysSeen = SEEN_PATTERNS.some((pattern) => pattern.test(q));
  if (saysNew && !saysSeen) return "new";
  if (saysSeen && !saysNew) return "seen";
  return null;
}

export function decideFamiliarity(options: {
  topic: string;
  stated: Familiarity | null;
  earlierSession: boolean;
  override?: Familiarity | null;
}): DecisionRecord {
  const topic = options.topic;

  if (options.override) {
    return {
      familiarity: options.override,
      source: "student-override",
      explanation:
        options.override === "new"
          ? `You chose to start ${topic} from the beginning.`
          : `You chose a short check on ${topic}. We will repair only the weak spots.`,
    };
  }

  if (options.stated) {
    return {
      familiarity: options.stated,
      source: "student-said",
      explanation:
        options.stated === "new"
          ? `You said you are new to ${topic}, so we will explain it from the start.`
          : `You said you have seen ${topic}, so we will check what you remember, then strengthen the weak spots.`,
    };
  }

  if (options.earlierSession) {
    return {
      familiarity: "seen",
      source: "earlier-session",
      explanation: `You did not say whether ${topic} is new. You have opened this topic before, so we will check what you remember. You can change this before we continue.`,
    };
  }

  return {
    familiarity: "new",
    source: "first-visit",
    explanation: `You did not say whether ${topic} is new. This is your first session on it, so we will start with the explanation. You can change this before we continue.`,
  };
}
