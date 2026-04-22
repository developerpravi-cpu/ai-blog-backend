const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generate = async (prompt, retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash-lite",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
      });
      return response.text;
    } catch (err) {
      if (err.status === 429 && i < retries - 1) {
        const delay = (i + 1) * 10000; // 10s, 20s, 30s
        console.log(`Rate limited. Retrying in ${delay / 1000}s...`);
        await new Promise((res) => setTimeout(res, delay));
      } else {
        throw err;
      }
    }
  }
};

// ✅ GENERATE BLOG
exports.generateBlog = async (req, res) => {
  try {
    const { title, keywords } = req.body;
    const content = await generate(
      `Write a professional blog on ${title} using keywords: ${keywords}`
    );
    res.json({ content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ IMPROVE CONTENT
exports.improveContent = async (req, res) => {
  try {
    const { content } = req.body;
    const improved = await generate(`Improve this blog:\n${content}`);
    res.json({ content: improved });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ GENERATE IDEAS
exports.generateIdeas = async (req, res) => {
  try {
    const { topic } = req.body;
    const ideas = await generate(
      `Give 5 blog ideas about ${topic}. Return as bullet points.`
    );
    res.json({ ideas });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ EXPAND CONTENT
exports.expandContent = async (req, res) => {
  try {
    const { content } = req.body;
    const expanded = await generate(`Expand this blog with more details:\n${content}`);
    res.json({ content: expanded });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};