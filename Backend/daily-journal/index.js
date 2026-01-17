const express = require("express");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5001;
app.use(express.static("public"));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

app.post("/journal-prompt", (req, res) => {
  const { mood } = req.body;
  console.log("Received mood:", mood);
  const prompt = `Write a short, encouraging journal prompt for someone feeling ${mood}.`;
  model.generateContent(prompt)
    .then(result => {
      const journalPrompt = result.response.text();
      res.json({ prompt: journalPrompt });
    })
    .catch(err=>{
      console.error(err);
      res.status(500).json({ error: "Something went wrong" });
    });
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
