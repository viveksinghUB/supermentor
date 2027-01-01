import Anthropic from "@anthropic-ai/sdk";
import type { Prompt } from "./model";

const MODEL = "claude-haiku-5-5";
/** Room for hidden thinking and a short answer. It also caps what one answer can cost. */
const MAX_TOKENS = 4000;
/** A whole worked problem is longer than a chat answer. */
const MAX_JSON_TOKENS = 12000;

export function claudeKey() {
  return (process.env.ANTHROPIC_API_KEY ?? "").trim().split(/\s+/).at(-1) ?? "";
}

/** The messages, with any pictures placed just before the last one's words. */
function withPictures({ messages, pictures }: Prompt): Anthropic.Beta.BetaMessageParam[] {
  const last = messages.at(-1);
  if (!pictures?.length || !last) return messages;
  return [
    ...messages.slice(0, -1),
    {
      role: last.role,
      content: [
        ...pictures.flatMap(({ label, jpeg }) => [
          { type: "text" as const, text: label },
          { type: "image" as const, source: { type: "base64" as const, media_type: "image/jpeg" as const, data: jpeg } },
        ]),
        { type: "text" as const, text: last.content },
      ],
    },
  ];
}

/** Claude's answer, piece by piece. */
export async function* claudeWords(prompt: Prompt, signal: AbortSignal): AsyncGenerator<string> {
  const model = prompt.model || process.env.CLAUDE_MODEL?.trim() || MODEL;
  const client = new Anthropic({ apiKey: claudeKey(), maxRetries: 1 });
  const stream = client.beta.messages.stream(
    {
      model,
      max_tokens: prompt.json ? (prompt.json.maxTokens ?? MAX_JSON_TOKENS) : MAX_TOKENS,
      // The notes are in the prompt and a student is waiting, so think briefly.
      output_config: {
        effort: prompt.json?.effort ?? "low",
        ...(prompt.json ? { format: { type: "json_schema" as const, schema: prompt.json.schema } } : {}),
      },
      system: [
        // The same for everyone on this chapter, so repeat questions reuse it at a lower price.
        { type: "text", text: prompt.stable, cache_control: { type: "ephemeral" } },
        { type: "text", text: prompt.student },
      ],
      messages: withPictures(prompt),
      // If a safety filter wrongly stops a question, another Claude model answers. Haiku has no such option.
      ...(model.includes("haiku")
        ? {}
        : { betas: ["server-side-fallback-2026-07-01" as const], fallbacks: "default" as const }),
    },
    { signal },
  );
  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta.type === "text_delta") yield event.delta.text;
  }
  const { stop_reason } = await stream.finalMessage();
  if (stop_reason !== "end_turn") throw new Error(`Claude stopped early: ${stop_reason}`);
}
