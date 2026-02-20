const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Frontend
app.get("/app", (req, res) => {
    res.sendFile(path.join(__dirname, "public/app.html"));
})

// Routes
app.post("/trivia", async (req, res) => {
    const { limit, categories, difficulty } = req.body;

    let triviaUrl = `https://the-trivia-api.com/v2/questions?limit=${limit}&difficulty=${difficulty}`
    if (categories !== "all") triviaUrl += `&categories=${categories.join(',')}`

    const triviaResponse = await fetch(triviaUrl)
    const triviaQuestions = await triviaResponse.json();

    return res.status(200).json(triviaQuestions);
})

// Server start
app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
})