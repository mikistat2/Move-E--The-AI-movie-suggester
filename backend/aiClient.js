import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
dotenv.config();
import express from "express";
import cors from "cors";
import axios from "axios";

const ai = new GoogleGenAI({});

export async function suggestMovies(userPrompt) {
  const instruction = `
You are a friendly movie recommender.
Given the user request below, return a JSON array of up to 3 objects with keys:
  - title (string) 
  - year (number)
  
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

// implementing the TMDB API to get the movie details of the AI suggestions




// ✅ use your v4 Bearer token safely
const API_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1NzM0MjEyYTczNDhlMWM2YTQwM2UzMTUzYzAwOTU5OCIsIm5iZiI6MTc1ODkzODY2MC45MzgsInN1YiI6IjY4ZDc0NjI0MTJlMmM4MzNhZWI5OTNkYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.kgtUSgdo3mGb2DTuI2YymgbhcSE-BwWNNrmTbjb9T08";
const API_BASE_URL = "https://api.themoviedb.org/3";

// ✅ Reusable options
const API_OPTIONS = {
  headers: {
    Authorization: `Bearer ${API_TOKEN}`,
    Accept: "application/json",
  },
};



export async function getMovieDetails(title, year) {
  const API_TOKEN = process.env.TMDB_BEARER;
  const API_BASE_URL = "https://api.themoviedb.org/3";
  const API_KEY = process.env.TMDB_API_KEY;
  const result = await axios.get(
    `${API_BASE_URL}/search/movie?query=${encodeURIComponent(title)}&year=${year}&api_key=${API_KEY}`
  );
  if (result.data.results.length === 0) {
    return null;
  }
  return result.data.results[0];
}
