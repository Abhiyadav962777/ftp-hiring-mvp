#!/usr/bin/env node
const Anthropic = require("@anthropic-ai/sdk");
const apiKey = process.env.ANTHROPIC_API_KEY;

if (!apiKey) {
  console.error("❌ API key not set!");
  console.error("Run: export ANTHROPIC_API_KEY=sk-ant-...");
  process.exit(1);
}

const client = new Anthropic({ apiKey });
const question = process.argv.slice(2).join(" ");

if (!question) {
  console.log("Usage: node ask.js 'your question'");
  process.exit(1);
}

(async () => {
  const msg = await client.messages.create({
    model: "claude-opus-4-6",
    max_tokens: 2048,
    messages: [{ role: "user", content: question }],
  });
  console.log("\n" + msg.content[0].text + "\n");
})();
