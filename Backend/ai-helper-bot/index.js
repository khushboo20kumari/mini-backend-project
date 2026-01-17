const express = require("express");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

app.get("/joke", (req, res) => {
  model.generateContent("Tell me a short, clean joke.")
    .then(result => {
      const joke = result.response.text();
      res.json({ joke });
    })
    .catch(err => {
      console.error(err);
      res.status(500).json({ error: "Something went wrong" });
    });
});
app.get("/motivation", (req, res) => {
  model.generateContent("Give me a motivational quote")
    .then(result => {
      const motivation = result.response.text();
      res.json({ motivation});
    })
    .catch(err => {
      console.error(err);
      res.status(500).json({ error: "Something went wrong" });
    });
});
app.get("/tip-of-the-day", (req, res) => {
  model.generateContent("Give me one short, interesting tip-of-the-day.")
    .then(result => {
      const tipOfTheDay = result.response.text();
      res.json({ tipOfTheDay });
    })
    .catch(err => {
      console.error(err);
      res.status(500).json({ error: "Something went wrong" });
    });
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
