const express = require("express");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

app.get("/fun-fact", (req, res) => {
  model.generateContent("Give me one short, interesting fun fact.")
    .then(result => {
      const fact = result.response.text();
      res.json({ fact });
    })
    .catch(err => {
      console.error(err);
      res.status(500).json({ error: "Something went wrong" });
    });
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
