// Text generation through Groq or Mistral (both speak the OpenAI chat API).
//
// The provider is picked from whichever key is set:
//   GROQ_API_KEY    -> Groq
//   MISTRAL_API_KEY -> Mistral
// If both are set, AI_PROVIDER=groq|mistral chooses.
//
// Providers retire models regularly, so unless AI_MODEL is set the model is
// picked at runtime: the first entry of `preferred` that the key can use,
// otherwise the first available chat model.

const PROVIDERS = {
  groq: {
    url: "https://api.groq.com/openai/v1/chat/completions",
    modelsUrl: "https://api.groq.com/openai/v1/models",
    keyEnv: "GROQ_API_KEY",
    preferred: [
      "openai/gpt-oss-120b",
      "llama-3.3-70b-versatile",
      "moonshotai/kimi-k2-instruct",
      "openai/gpt-oss-20b",
      "llama-3.1-8b-instant",
    ],
  },
  mistral: {
    url: "https://api.mistral.ai/v1/chat/completions",
    modelsUrl: "https://api.mistral.ai/v1/models",
    keyEnv: "MISTRAL_API_KEY",
    preferred: ["mistral-medium-latest", "mistral-small-latest", "mistral-large-latest"],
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

// Models that cannot do plain chat completions
const NON_CHAT = /whisper|tts|guard|embed|moderation|ocr|playai|orpheus|compound|audio|vision/i;

const modelCache = {};

async function listModels(name, apiKey) {
  const res = await fetch(PROVIDERS[name].modelsUrl, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!res.ok) throw new Error(`${name} models API error ${res.status}`);
  const data = await res.json();
  return (data.data || []).filter(m => m.active !== false).map(m => m.id);
}

async function resolveModel(name, apiKey) {
  if (process.env.AI_MODEL) return process.env.AI_MODEL;
  if (modelCache[name]) return modelCache[name];
  const available = await listModels(name, apiKey);
  const chosen =
    PROVIDERS[name].preferred.find(id => available.includes(id)) ||
    available.find(id => !NON_CHAT.test(id));
  if (!chosen) throw new Error(`No chat model available on ${name}`);
  modelCache[name] = chosen;
  return chosen;
}

export async function aiProviderInfo() {
  const name = pickProvider();
  const apiKey = process.env[PROVIDERS[name].keyEnv];
  return { provider: name, model: await resolveModel(name, apiKey) };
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
      model: await resolveModel(name, apiKey),
      messages,
      temperature,
    }),
  });

  if (!res.ok) {
    // A retired model: forget it so the next call picks a current one
    if (res.status === 404 || res.status === 400) delete modelCache[name];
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
