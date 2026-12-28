import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static("."));

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body?.message;
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Please enter a question." });
    }
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: "OPENAI_API_KEY is not configured." });
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: "You are Learnify, a friendly AI learning assistant for school and college students. Answer questions clearly and simply. Explain different subjects in a student-friendly way.",
      input: message.trim()
    });
    res.json({ reply: response.output_text || "Empty reply" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Sorry! AI could not respond. Please try again." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Learnify running at http://localhost:${port}`));
