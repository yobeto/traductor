import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { OpenAI } from "openai";

dotenv.config();

const app = express();
const port = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/translate", async (req, res) => {
  const { sourceCode, fromLang, toLang } = req.body;

  const prompt = `Traduce el siguiente código de ${fromLang} a ${toLang}:

${sourceCode}`;

  try {
    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "gpt-4",
      temperature: 0.2,
    });

    const translatedCode = completion.choices[0].message.content;
    res.json({ translatedCode });
  } catch (error) {
    console.error("OpenAI error:", error);
    res.status(500).json({ error: "Error al traducir el código" });
  }
});

app.get("/", (req, res) => {
  res.send("API de traducción operativa 🚀");
});

app.listen(port, () => {
  console.log(`Servidor backend corriendo en http://localhost:${port}`);
});
