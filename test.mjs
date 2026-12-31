import test from "node:test";
import assert from "node:assert/strict";
import { TOOL_REGISTRY, getOpenAITools, getAnthropicTools, executeToolCall } from "./index.mjs";

test("exports 30 verified tools across all 20 APIs", () => {
  assert.equal(TOOL_REGISTRY.length, 30);
});

test("formats OpenAI function calling tools cleanly", () => {
  const tools = getOpenAITools(["url_to_markdown", "get_sec_financials", "verify_email"]);
  assert.equal(tools.length, 3);
  assert.equal(tools[0].type, "function");
  assert.equal(tools[0].function.name, "verify_email");
  assert.ok(tools[0].function.parameters.properties.email);
});

test("formats Anthropic Claude tool_use schemas cleanly", () => {
  const tools = getAnthropicTools(["calculate_landed_cost", "redact_pii_secrets"]);
  assert.equal(tools.length, 2);
  assert.ok(tools[0].input_schema.properties);
});

test("executeToolCall rejects missing RAPIDAPI_KEY with helpful subscribe URL", async () => {
  await assert.rejects(
    () => executeToolCall("verify_email", { email: "hello@github.com" }, ""),
    (err) => err instanceof Error && err.message.includes("rapidapi.com/JackyLiu-boRo32sc0/api/email-validator")
  );
});
