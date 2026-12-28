import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const message = req.body?.message;
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Please enter a question." });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: "OPENAI_API_KEY is not configured in the deployment environment." });
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: "You are Learnify, a friendly AI learning assistant for school and college students. Answer questions clearly and simply. Explain different subjects in a student-friendly way.",
      input: message.trim()
    });

    return res.status(200).json({ reply: response.output_text || "I couldn't generate an answer. Please try again." });
  } catch (error) {
    console.error("Learnify chat error:", error);
    return res.status(500).json({ error: "Sorry! Learnify could not respond. Please try again." });
  }
}
