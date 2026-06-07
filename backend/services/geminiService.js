const geminiClient = require("../clients/geminiClient");

async function extractIntent(message) {
  const prompt = `
You are an ecommerce AI router.

Return ONLY valid JSON. No markdown. No explanation.

Valid types:
1. product_search
2. delivery_quote
3. normal_chat

Format:
{
  "type": "product_search",
  "query": "string"
}

User: ${message}
`;

  const result = await geminiClient.generate(prompt);

  try {
    return JSON.parse(result);
  } catch (err) {
    return {
      type: "normal_chat",
      query: message
    };
  }
}

async function chat(message) {
  return await geminiClient.generate(message);
}

module.exports = { extractIntent, chat };