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

const VALID_DIFFICULTIES = ["easy", "medium", "hard"];
const VALID_CATEGORIES = ["all", "music", "sport_and_leisure", "film_and_tv", "arts_and_literature", "history", "society_and_culture", "science", "geography", "food_and_drink", "general_knowledge"];

// Routes
app.post("/trivia", async (req, res) => {
    const { limit, categories, difficulty } = req.body;

    if (!limit || limit < 3 || limit > 10)
        return res.status(400).json({ error: "Limit must be between 3 and 10" });

    if (!VALID_DIFFICULTIES.includes(difficulty))
        return res.status(400).json({ error: "Invalid difficulty" });

    if (!Array.isArray(categories) || categories.length === 0)
        return res.status(400).json({ error: "Categories must be a non-empty array" });

    const invalidCategory = categories.find(c => c !== "all" && !VALID_CATEGORIES.includes(c));
    if (invalidCategory)
        return res.status(400).json({ error: `Invalid category: ${invalidCategory}` });

    let triviaUrl = `https://the-trivia-api.com/v2/questions?limit=${limit}&difficulty=${difficulty}`
    if (!categories.includes("all")) triviaUrl += `&categories=${categories.join(',')}`

    try {
        const triviaResponse = await fetch(triviaUrl);
        if (!triviaResponse.ok)
            return res.status(triviaResponse.status).json({ error: "trivia API request failed" });

        const triviaQuestions = await triviaResponse.json();
        return res.status(200).json(triviaQuestions);
    } catch (e) {
        return res.status(500).json({ error: "trivia API request failed" });
    }
})

// Server start
app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
})