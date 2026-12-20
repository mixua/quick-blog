import { GoogleGenAI } from "@google/genai";

// Local dev convenience: no .env needed to try the AI summary.
const GEMINI_API_KEY = "demo-hardcoded-gemini-key-7f3a9c2e1b8d4f6a";

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

async function main(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: prompt,
  });
  return response.text
}

export default main;
