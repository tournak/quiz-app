// Elements
const startButton = document.getElementById("startButton");
const limitInput = document.getElementById("limitInput");
const difficultyInput = document.getElementById("difficultyInput");

// Event Listeners
startButton.addEventListener("click", async (e) => {
    e.preventDefault();

    const postData = {
        limit: limitInput.value,
        difficulty: difficultyInput.value,
        categories: [...document.querySelectorAll(".categoryInput.selected")].map(c => c.value),
    }

    const response = await fetch("/trivia", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(postData),
    });

    const data = await response.json();

    console.log(data);
})