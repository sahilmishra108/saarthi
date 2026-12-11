// Google retires Gemini models over time; keep the model name in one place.
// Override with the GEMINI_MODEL environment variable if needed.
export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-flash-latest";
