export const LIMITS = { title: [10, 150], question: [0, 3000], answer: [2, 3000] } as const;

const CONTACT: [RegExp, string][] = [
  [/[\w.+-]+@[\w-]+\.[a-z]{2,}/i, "an email address"],
  [/(?<![\d.])(?:\+?91[\s-]?|0)?(?!\d*0{5})[6-9]\d{4}[\s-]?\d{5}(?!\d)/, "a phone number"],
  [/(?<![\d.])(?:\+?91[\s-]?|0)?[6-9]\d{2}[\s-]\d{3}[\s-]\d{4}(?!\d)/, "a phone number"],
  [/https?:\/\/|www\.|\b(?:t|wa)\.me\b|\b[\w-]{2,}\.(?:com|org|co\.in|gg|ly|io)\b/i, "a link"],
  [/(?:^|\s)@[a-z_][\w.]{2,}/i, "a social media name"],
  [/\b(?:instagram|insta|whats\s?app|snapchat|telegram|discord)\b/i, "a social media name"],
];

const RUDE =
  /(?<![\p{L}\p{M}])(?:f+u+c+k\w*|motherf\w*|shit+y?|bullshit|bitch(?:es)?|ass?hole|bastards?|sluts?|whores?|chut+[iy]+y?a+|madar?chod|b[ea]h?a?nchod|bhosdi\w*|gand+u|चूतिया|मादरचोद|बहनचोद|भोसड़ी|गांडू)(?![\p{L}\p{M}])/iu;

/** Hindi digits count too when looking for a phone number. */
function plainDigits(text: string) {
  return text.replace(/[०-९]/g, (digit) => String(digit.charCodeAt(0) - 0x0966));
}

/** Says what to change, or returns null when the text can be posted. The same check runs in the browser and on the server. */
export function problemWith(text: string): string | null {
  const plain = plainDigits(text);
  const found = CONTACT.find(([pattern]) => pattern.test(plain));
  if (found) return `This looks like it has ${found[1]}. Take it out to stay safe, then post again.`;
  if (RUDE.test(plain)) return "Some of these words are not okay here. Please reword it, then post again.";
  return null;
}

export function lengthProblem(kind: keyof typeof LIMITS, text: string): string | null {
  const [least, most] = LIMITS[kind];
  const name = kind === "title" ? "question" : kind === "answer" ? "answer" : "details";
  if (text.length < least) return `Make the ${name} a little longer, at least ${least} letters.`;
  if (text.length > most) return `Keep the ${name} under ${most} letters. This has ${text.length}.`;
  return null;
}
