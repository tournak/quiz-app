// Elements
const triviaSettings = document.getElementById("triviaSettings");
const trivia = document.getElementById("trivia");
const triviaResults = document.getElementById("triviaResults");
const scoreElement = document.getElementById("score");
const startButton = document.getElementById("startButton");
const limitInput = document.getElementById("limitInput");
const difficultyInput = document.getElementById("difficultyInput");
const questionContainer = document.getElementById("questionContainer");
const nextQuestion = document.getElementById("nextQuestion");
const messageElement = document.getElementById("message");

// State
let score = 0;
let questions;
let question;
let currentQuestionIndex = 0;

// Functions
function populateQuestion() {
    questionContainer.innerHTML = ""; // Clear previous question
    nextQuestion.disabled = true;
    nextQuestion.textContent = currentQuestionIndex === questions.length - 1 ? "See Results" : "Next Question";

    const questionEl = document.createElement("div");
    questionEl.classList.add("question");

    const answersEl = document.createElement("div");
    answersEl.classList.add("answers");

    const answers = [];

    for (const incorrect of question.incorrectAnswers)
        answers.push({ answer: incorrect, correct: false });

    answers.push({ answer: question.correctAnswer, correct: true });
    answers.sort(() => Math.random() - 0.5); // Simple randomization

    question.answers = answers;

    for (const answer of answers) {
        let answerEl = document.createElement("button");
        answerEl.classList.add("answer");
        answerEl.textContent = answer.answer;

        answerEl.addEventListener("click", () => {
            nextQuestion.disabled = false;

            const allAnswers = document.getElementsByClassName("answer");

            for (const el of allAnswers) {
                const answerText = el.textContent;
                const answerData = question.answers.find(a => a.answer === answerText);

                el.classList.add(answerData.correct ? "correct" : "incorrect");
                el.disabled = true;
            }

            if (answer.correct) score++;
        });

        answersEl.append(answerEl);
    }

    const questionText = document.createElement("div");
    questionText.classList.add("questionText");
    questionText.textContent = question.question.text;

    questionEl.append(questionText);
    questionEl.append(answersEl);

    questionContainer.appendChild(questionEl);
}

function startGame() {
    triviaSettings.style.display = "none";
    trivia.style.display = "block";

    question = questions[currentQuestionIndex];
    populateQuestion();

    nextQuestion.addEventListener("click", () => {
        if (currentQuestionIndex === questions.length - 1) {
            endGame();
            return;
        }
        currentQuestionIndex++;
        question = questions[currentQuestionIndex];
        populateQuestion();
    });
}

function endGame() {
    trivia.style.display = "none";
    triviaResults.style.display = "block";

    scoreElement.textContent = `You correctly answered ${score} / ${questions.length} questions`;

    let message;
    const percentage = score / questions.length;

    if (percentage <= 0.2) message = "Better Luck Next Time!";
    else if (percentage <= 0.4) message = "Solid Effort!";
    else if (percentage <= 0.6) message = "Good Job!";
    else if (percentage <= 0.8) message = "Excellent!";
    else if (percentage <= 1) message = "Perfect!";

    messageElement.textContent = message;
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

    const data = await response.json();

    if (!response.ok) {
        alert(`Request failed: ${data.error}`);
        return;
    }

    questions = data;
    startGame();
});