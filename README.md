# AI Agent Tool Kits — 30 Live Tools for OpenAI, Claude, Vercel AI SDK & LangChain

Zero-dependency JavaScript/ESM + JSON tool definitions connecting **OpenAI Function Calling**, **Anthropic Claude Tool Use**, **Vercel AI SDK**, **LangChain**, and **CrewAI** to **30 live real-time endpoints** across all **20 Kai6Iu RapidAPI Edge APIs** ($2.99–$4.99/mo PRO, free tier included).

- **Hub & Live Demos**: https://kai6iu.github.io/
- **20 Free Zero-Signup Web Tools**: https://kai6iu-dev-tools.pages.dev/
- **Remote MCP Servers**: https://kai6iu.github.io/mcp-servers/

## Usage (OpenAI & Anthropic)

```js
import { getOpenAITools, getAnthropicTools, executeToolCall } from "./index.mjs";

// 1. Pass directly into OpenAI chat.completions.create({ tools })
const openaiTools = getOpenAITools(["url_to_markdown", "get_sec_financials", "verify_email"]);

// 2. Or pass directly into Anthropic messages.create({ tools })
const claudeTools = getAnthropicTools(["check_vendor_status", "redact_pii_secrets", "calculate_landed_cost"]);

// 3. Execute any tool call returned by the LLM:
const result = await executeToolCall("get_sec_financials", { ticker: "AAPL" }, process.env.RAPIDAPI_KEY);
console.log(result);
```

## Included JSON Exports
- `schemas/openai-tools.json` — Ready-to-paste OpenAI Functions / ChatGPT Actions JSON (30 tools)
- `schemas/anthropic-tools.json` — Ready-to-paste Anthropic Claude `tools` JSON (30 tools)

## Run Unit Tests
```bash
node --test test.mjs
```
