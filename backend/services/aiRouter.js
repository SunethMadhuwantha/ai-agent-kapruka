const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function routeUserQuery(message) {
  const model = "gemini-2.0-flash"; // ⚠️ change from 2.5-flash (quota problem)

  const prompt = `
You are an AI routing engine for a Sri Lankan e-commerce assistant.

Convert user message into STRICT JSON only.

Return format:
{
  "intent": "search_products | check_delivery | general_chat",
  "query": "...",
  "filters": {
    "max_price": null,
    "category": null,
    "city": null
  }
}

USER MESSAGE:
${message}
`;

  try {
    const result = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    // ✅ correct extraction
    const text = result.response.text();

    return JSON.parse(text);
  } catch (err) {
    console.error("Gemini error:", err.message);

    // fallback so system still works
    return {
      intent: "search_products",
      query: message,
      filters: {},
    };
  }
}

module.exports = { routeUserQuery };