import express from "express";
import { OpenAI } from "openai";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post("/ai-suggest", async (req, res) => {
  const { prompt } = req.body;
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful movie expert. When given a description, suggest 3 movie titles with a short reason for each." },
        { role: "user", 
        content: prompt }
      ],
      max_tokens: 300,
    });
    const aiText = completion.choices[0].message.content;
    res.json({ suggestions: aiText });
  } catch (err) {
    res.status(500).json({ error: "AI suggestion failed" });
  }
  
});

// if (process.env.NODE_ENV !== "production") {
//   (async () => {
//     const prompt = "Suggest 3 sci-fi movies";
//     const completion = await openai.chat.completions.create({
//       model: "gpt-3.5-turbo",
//       messages: [
//         { role: "system", content: "You are a helpful movie expert. When given a description, suggest 3 movie titles. And make your response structured with 3 arrays of titles" },
//         { role: "user", content: prompt }
//       ],
//       max_tokens: 300,
//     });
//     console.log("AI Suggestions:\n", completion.choices[0].message.content);
//   })();
// }

export default router;