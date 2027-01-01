/**
 * The only file that talks to the AI service. It runs on the server, so the key never reaches the browser.
 *
 * NVIDIA's hosted Nemotron is the default. Any other host with an OpenAI-style
 * chat API works by setting AI_BASE_URL and AI_MODEL, with no code change.
 */
export type ModelMessage = { role: "system" | "user" | "assistant"; content: string };

const FIRST_WORD_MS = 20_000;
const WHOLE_ANSWER_MS = 50_000;
const MAX_TOKENS = 1200;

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
  const key = settings()?.key;
  return (key ? text.replaceAll(key, "[key]") : text).replace(/Bearer\s[^"]*/g, "Bearer [key]");
}

export function aiReady() {
  return settings() !== null;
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

/**
 * Starts an answer. Resolves once the first words have arrived, so that the
 * caller can still fall back to the chapter notes if the service is down or busy.
 */
export async function startAnswer(messages: ModelMessage[], signal: AbortSignal): Promise<AsyncGenerator<string>> {
  const config = settings();
  if (!config) throw new Error("No AI key is set");

  const stop = new AbortController();
  const firstWord = setTimeout(() => stop.abort(new Error("The AI service was too slow to start")), FIRST_WORD_MS);
  const all = AbortSignal.any([signal, stop.signal, AbortSignal.timeout(WHOLE_ANSWER_MS)]);

  try {
    const response = await fetch(config.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.key}`,
        "Content-Type": "application/json",
        Accept: "text/event-stream",
      },
      body: JSON.stringify({
        model: config.model,
        messages,
        temperature: 0.4,
        max_tokens: MAX_TOKENS,
        stream: true,
        // Nemotron thinks at length by default. A student is waiting, and the notes are in the prompt.
        reasoning_effort: "none",
      }),
      signal: all,
      cache: "no-store",
    });
    if (!response.ok || !response.body) {
      const detail = (await response.text().catch(() => "")).slice(0, 300);
      throw new Error(`The AI service answered ${response.status}: ${detail}`);
    }
    const words = readEvents(response.body);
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
