const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

let storedText = "";

// POST /upload-text
app.post("/upload-text", (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== "string") {
    return res.status(400).json({ error: "Campo 'text' é obrigatório." });
  }
  storedText = text.trim();
  res.json({ message: "Texto armazenado com sucesso.", length: storedText.length });
});

// POST /ask
app.post("/ask", async (req, res) => {
  const { question } = req.body;
  if (!question || typeof question !== "string") {
    return res.status(400).json({ error: "Campo 'question' é obrigatório." });
  }
  if (!storedText) {
    return res.status(400).json({ error: "Nenhum texto base foi carregado ainda. Use /upload-text primeiro." });
  }

  const systemPrompt = `Você é um assistente especializado que responde perguntas EXCLUSIVAMENTE com base no texto fornecido abaixo. 
Não use conhecimento externo. 
Se a resposta não estiver no texto, responda exatamente: "Não sei com base nas informações fornecidas."
Seja direto e objetivo.

TEXTO BASE:
${storedText}`;

  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      systemInstruction: systemPrompt
    });
    const result = await model.generateContent(question);
    const answer = result.response.text();
    res.json({ answer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro interno ao chamar a IA." });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Backend rodando em http://localhost:${PORT}`));
