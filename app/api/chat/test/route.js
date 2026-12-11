import { generateText, aiProviderInfo } from "@/lib/ai";

// Quick check that the AI provider (Groq or Mistral) is configured and answering.
export async function GET() {
  try {
    const info = await aiProviderInfo();
    const text = await generateText("Say 'Hello from Vyora!' in one sentence.");
    return Response.json({ success: true, message: text, ...info });
  } catch (error) {
    console.error("Test API Error:", error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
