import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
dotenv.config();

const ai = new GoogleGenAI({});

export async function suggestMovies(userPrompt) {
  const instruction = `
You are a friendly movie recommender.
Given the user request below, return a JSON array of up to 3 objects with keys:
  - title (string) + the year of the movie only
  
Return ONLY valid JSON (no extra commentary). User request: ${JSON.stringify(userPrompt)}
  `;

  const resp = await ai.models.generateContent({
    model: "gemini-2.5-flash-lite",
    contents: instruction,
  });

  const text = resp.text;
  try {
    return JSON.parse(text);
  } catch (err) {
    const m = text.match(/[\[{].*[\]}]/s);
    if (m) return JSON.parse(m[0]);
    throw new Error("Failed to parse AI response as JSON: " + err.message + "\nRaw response:\n" + text);
  }
}