import { describe, expect, it } from "vitest";
import { normalizeHeartbeatRunUsageJson } from "../services/heartbeat.ts";

describe("normalizeHeartbeatRunUsageJson", () => {
  it("adds derived total and cost fields while preserving usage metadata", () => {
    const usage = normalizeHeartbeatRunUsageJson(
      {
        model: "gpt-5.4",
        provider: "openai",
        inputTokens: 12,
        outputTokens: 5,
        rawInputTokens: 15,
        rawOutputTokens: 8,
      },
      { costCents: 34 },
    );

    expect(usage).toMatchObject({
      model: "gpt-5.4",
      provider: "openai",
      inputTokens: 12,
      outputTokens: 5,
      totalTokens: 17,
      rawInputTokens: 15,
      rawOutputTokens: 8,
      rawTotalTokens: 23,
      costCents: 34,
    });
  });

  it("normalizes legacy snake_case usage fields and defaults missing cost to zero", () => {
    const usage = normalizeHeartbeatRunUsageJson({
      input_tokens: 3,
      cached_input_tokens: 7,
      output_tokens: 2,
    });

    expect(usage).toMatchObject({
      inputTokens: 3,
      cachedInputTokens: 7,
      outputTokens: 2,
      totalTokens: 5,
      costCents: 0,
    });
  });
});
