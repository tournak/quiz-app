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
app.post("/trivia", (req, res) => {
    const { limit, categories, difficulty } = req.body;

    console.log(limit, difficulty, categories);

    return res.status(200).json({"message": "success"})
})

// Server start
app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
})