// Text generation through Groq or Mistral (both speak the OpenAI chat API).
//
// The provider is picked from whichever key is set:
//   GROQ_API_KEY    -> Groq     (default model: llama-3.3-70b-versatile)
//   MISTRAL_API_KEY -> Mistral  (default model: mistral-small-latest)
// If both are set, AI_PROVIDER=groq|mistral chooses. AI_MODEL overrides the model.

const PROVIDERS = {
  groq: {
    url: "https://api.groq.com/openai/v1/chat/completions",
    keyEnv: "GROQ_API_KEY",
    defaultModel: "llama-3.3-70b-versatile",
  },
  mistral: {
    url: "https://api.mistral.ai/v1/chat/completions",
    keyEnv: "MISTRAL_API_KEY",
    defaultModel: "mistral-small-latest",
  },
};

function pickProvider() {
  const requested = process.env.AI_PROVIDER?.toLowerCase();
  if (requested && PROVIDERS[requested]) return requested;
  if (process.env.GROQ_API_KEY) return "groq";
  if (process.env.MISTRAL_API_KEY) return "mistral";
  throw new Error(
    "No AI provider configured: set GROQ_API_KEY or MISTRAL_API_KEY."
  );
}

export function aiProviderInfo() {
  const name = pickProvider();
  return { provider: name, model: process.env.AI_MODEL || PROVIDERS[name].defaultModel };
}

export async function generateText(prompt, { system, temperature = 0.7 } = {}) {
  const name = pickProvider();
  const provider = PROVIDERS[name];
  const apiKey = process.env[provider.keyEnv];
  if (!apiKey) throw new Error(`${provider.keyEnv} is not set.`);

  const messages = [];
  if (system) messages.push({ role: "system", content: system });
  messages.push({ role: "user", content: prompt });

  const res = await fetch(provider.url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: process.env.AI_MODEL || provider.defaultModel,
      messages,
      temperature,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`${name} API error ${res.status}: ${detail.slice(0, 300)}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}

// Drop-in for the old Gemini model object: model.generateContent(prompt)
// resolves to { response: { text() } }.
export const model = {
  async generateContent(prompt) {
    const text = await generateText(prompt);
    return { response: { text: () => text } };
  },
};

// Parse a JSON object from a model reply, ignoring code fences or any text
// the model adds before or after it.
export function parseJSON(text) {
  const cleaned = text.replace(/```(?:json)?\n?/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end <= start) throw new Error("AI reply contained no JSON object");
  return JSON.parse(cleaned.slice(start, end + 1));
}
