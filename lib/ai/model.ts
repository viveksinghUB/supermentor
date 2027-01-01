/**
 * The only way to the AI service. It runs on the server, so no key ever reaches the browser.
 *
 * With ANTHROPIC_API_KEY set, Claude answers. Otherwise NVIDIA's hosted Nemotron does, or any
 * other host with an OpenAI-style chat API that AI_BASE_URL and AI_MODEL name.
 */
import { claudeKey, claudeWords } from "./claude";

export type Prompt = {
  /** Rules and chapter notes: the same for every student on the chapter. */
  stable: string;
  /** Where this student is in the chapter. */
  student: string;
  messages: { role: "user" | "assistant"; content: string }[];
  /** Ask for one JSON object of this shape instead of words. */
  json?: { schema: Record<string, unknown>; effort: "low" | "medium"; maxTokens?: number; waitMs?: number };
  /** Pages of a PDF as JPEG pictures, shown before the last message. Claude only. */
  pictures?: { label: string; jpeg: string }[];
  /** Use another Claude model than the chat does. */
  model?: string;
};

const FIRST_WORD_MS = 20_000;
const WHOLE_ANSWER_MS = 50_000;
const MAX_TOKENS = 1200;
const MAX_JSON_TOKENS = 6000;
/** Just under the 60 seconds that a route may run. */
const WHOLE_JSON_MS = 55_000;

function settings() {
  // A key is one word. A label copied along with it, such as "nvidia nvapi-…", is dropped.
  const key = (process.env.AI_API_KEY || process.env.NVIDIA_API_KEY || "").trim().split(/\s+/).at(-1) ?? "";
  if (!key) return null;
  return {
    key,
    url: `${(process.env.AI_BASE_URL || "https://integrate.api.nvidia.com/v1").trim().replace(/\/+$/, "")}/chat/completions`,
    model: (process.env.AI_MODEL || "nvidia/nemotron-3-ultra-550b-a55b").trim(),
  };
}

/** The error as text for the server log, with the key taken out. Some errors quote the request headers. */
export function safeError(error: unknown) {
  const text = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  const keys = [claudeKey(), settings()?.key].filter((key) => key);
  return keys
    .reduce<string>((safe, key) => safe.replaceAll(key as string, "[key]"), text)
    .replace(/Bearer\s[^"]*/g, "Bearer [key]");
}

export function aiReady() {
  return claudeKey() !== "" || settings() !== null;
}

/** Pulls the text out of a server-sent event stream. Hidden reasoning is skipped. */
async function* readEvents(body: ReadableStream<Uint8Array>): AsyncGenerator<string> {
  const reader = body.pipeThrough(new TextDecoderStream() as ReadableWritablePair<string, Uint8Array>).getReader();
  let buffer = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) throw new Error("The AI service closed the answer early");
      buffer += value;
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (data === "[DONE]") return;
        const event = JSON.parse(data) as {
          error?: unknown;
          choices?: { delta?: { content?: string | null }; finish_reason?: string | null }[];
        };
        if (event.error) throw new Error("The AI service reported an error mid-answer");
        const text = event.choices?.[0]?.delta?.content;
        if (text) yield text;
        if (event.choices?.[0]?.finish_reason === "length") throw new Error("The answer reached the length limit");
      }
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
}

async function* nemotronWords(prompt: Prompt, signal: AbortSignal): AsyncGenerator<string> {
  const config = settings();
  if (!config) throw new Error("No AI key is set");
  const response = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.key}`,
      "Content-Type": "application/json",
      Accept: "text/event-stream",
    },
    body: JSON.stringify({
      model: config.model,
      messages: [
        {
          role: "system",
          content: `${prompt.stable}\n\n${prompt.student}${
            prompt.json ? `\n\nReply with one JSON object and nothing else. Its JSON schema: ${JSON.stringify(prompt.json.schema)}` : ""
          }`,
        },
        ...prompt.messages,
      ],
      temperature: 0.4,
      max_tokens: prompt.json ? MAX_JSON_TOKENS : MAX_TOKENS,
      stream: true,
      // Nemotron thinks at length by default. A student is waiting, and the notes are in the prompt.
      reasoning_effort: "none",
    }),
    signal,
    cache: "no-store",
  });
  if (!response.ok || !response.body) {
    const detail = (await response.text().catch(() => "")).slice(0, 300);
    throw new Error(`The AI service answered ${response.status}: ${detail}`);
  }
  yield* readEvents(response.body);
}

/** One whole JSON answer. Its shape is not proven, so check it before use. */
export async function askJson(prompt: Prompt, signal: AbortSignal): Promise<unknown> {
  const all = AbortSignal.any([signal, AbortSignal.timeout(prompt.json?.waitMs ?? WHOLE_JSON_MS)]);
  let text = "";
  for await (const piece of claudeKey() ? claudeWords(prompt, all) : nemotronWords(prompt, all)) text += piece;
  return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
}

/**
 * Starts an answer. Resolves once the first words have arrived, so that the
 * caller can still fall back to the chapter notes if the service is down or busy.
 */
export async function startAnswer(prompt: Prompt, signal: AbortSignal): Promise<AsyncGenerator<string>> {
  const stop = new AbortController();
  const firstWord = setTimeout(() => stop.abort(new Error("The AI service was too slow to start")), FIRST_WORD_MS);
  const all = AbortSignal.any([signal, stop.signal, AbortSignal.timeout(WHOLE_ANSWER_MS)]);
  const words = claudeKey() ? claudeWords(prompt, all) : nemotronWords(prompt, all);
  try {
    const first = await words.next();
    if (first.done) throw new Error("The AI service sent an empty answer");
    return (async function* () {
      yield first.value;
      yield* words;
    })();
  } finally {
    clearTimeout(firstWord);
  }
}
