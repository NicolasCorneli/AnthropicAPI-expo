const express = require("express");
const router = express.Router();
const axios = require("axios");
require('dotenv').config();

// Função para transformar messages em prompt string para Claude
function buildPrompt(messages) {
  return messages.map(msg => {
    if (msg.role === "user") return `Human: ${msg.content}`;
    if (msg.role === "assistant") return `Assistant: ${msg.content}`;
    return "";
  }).join("\n") + "\nAssistant:"; // adiciona o prompt para resposta do assistente
}

router.post("/chat", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "messages deve ser um array." });
  }

  const prompt = buildPrompt(messages);

  try {
    const response = await axios.post(
      "https://api.anthropic.com/v1/complete",
      {
        model: "claude-1",
        prompt: prompt,
        max_tokens_to_sample: 300,
        stop_sequences: ["Human:"], // para parar a resposta quando aparecer o próximo human
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.CLAUDE_API_KEY,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error("Erro ao enviar mensagem", error.response?.data || error.message);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
