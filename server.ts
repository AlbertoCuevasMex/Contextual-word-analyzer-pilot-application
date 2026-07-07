import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

// Import our local offline pipeline, detectors, and traditional translators
import { detectLanguageOffline } from "./src/data/languageDetector";
import { analyzeWordOffline } from "./src/data/nlpPipeline";
import { detectLanguageTraditional, analyzeParagraphTraditional } from "./src/data/traditionalTranslator";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// 1. Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 2. Language Detection API (Traditional with Offline Fallback)
app.post("/api/detect-language", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || typeof text !== "string" || text.trim() === "") {
      res.status(400).json({ error: "Text paragraph content is required." });
      return;
    }

    const result = await detectLanguageTraditional(text);
    res.json(result);
  } catch (error: any) {
    console.error("Error in detect-language route:", error);
    res.status(500).json({ error: error.message || "Failed to identify the text language." });
  }
});

// 3. Word Analysis API (Offline)
app.post("/api/analyze-word", (req, res) => {
  try {
    const { word, sourceLanguage, explanationLanguage } = req.body;
    if (!word || typeof word !== "string") {
      res.status(400).json({ error: "Target word is required." });
      return;
    }

    const result = analyzeWordOffline(word, sourceLanguage || "German", explanationLanguage || "en");
    res.json(result);
  } catch (error: any) {
    console.error("Error in offline analyze-word:", error);
    res.status(500).json({ error: error.message || "Failed to analyze the selected word locally." });
  }
});

// 4. Batch Paragraph Analysis API (Traditional with Offline Fallback)
app.post("/api/analyze-paragraph", async (req, res) => {
  try {
    const { text, sourceLanguage, explanationLanguage } = req.body;
    if (!text || typeof text !== "string" || text.trim() === "") {
      res.status(400).json({ error: "Source text paragraph is required." });
      return;
    }

    const result = await analyzeParagraphTraditional(text, sourceLanguage || "German", explanationLanguage || "en");
    res.json(result);
  } catch (error: any) {
    console.error("Error in analyze-paragraph route:", error);
    res.status(500).json({ error: error.message || "Failed to analyze the paragraph." });
  }
});

// Serve Vite dynamic client in development or build files in production
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("[Server] Vite dev middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("[Server] Static files directory served:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Express] Full-stack offline server running on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
});
