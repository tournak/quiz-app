// Elements
const startButton = document.getElementById("startButton");
const limitInput = document.getElementById("limitInput");
const difficultyInput = document.getElementById("difficultyInput");
const trivia = document.getElementById("trivia");

// Functions
function loadTrivia(questions) {
    for (const question of questions) {
        const questionEl = document.createElement("div");
        questionEl.textContent = question.question.text;
        trivia.appendChild(questionEl);
    }
}

// Event Listeners
startButton.addEventListener("click", async (e) => {
    e.preventDefault();

    const postData = {
        limit: limitInput.value,
        difficulty: difficultyInput.value,
        categories: [...document.querySelectorAll(".categoryInput:checked")].map(c => c.value),
    }

    const response = await fetch("/trivia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
    });

    const questions = await response.json();
    loadTrivia(questions);
});

