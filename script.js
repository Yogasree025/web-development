const quizData = [
    {
        question: "What is the largest ocean in the world?",
        options: ["Pacific Ocean", "Artic Ocean", "Atlantic Ocean", "Indian Ocean"],
        correct: "Pacific Ocean"
    },
    {
        question: "Which gas is used to extinguish fires?",
        options: ["Oxygen", "Nitrogen", "Hydrogen", "Carbon dioxide"],
        correct: "Carbon dioxide"
    },
    {
        question: "Which country is known as the Land of the midnight sun?",
        options: ["Japan", "Norway", "Australia", "Canada"],
        correct: "Norway"
    },
    {
        question: "What is the capital of city of Japan?",
        options:["beijing","Tokyo","seoul","Bangkok"],
        correct: "Tokyo"
    },
    {
        question:"Which is the main ingredient in guacamole?",
        option:["Tomato","Onion","Avocado","Pepper"],
        correct: "Avocado"
    }

];
const quiz = document.getElementById("quiz");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const timerElement = document.getElementById("time");
const progress = document.getElementById("progress");

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

function startTimer() {
    timeLeft = 15;
    timerElement.innerText = timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        timerElement.innerText = timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function loadQuestion() {
    clearInterval(timer);
    quiz.innerHTML = "";

    let q = quizData[currentQuestion];

    let questionElement = document.createElement("h3");
    questionElement.innerText = q.question;
    quiz.appendChild(questionElement);

    q.options.forEach(option => {
        let button = document.createElement("div");
        button.innerText = option;
        button.classList.add("option");
        button.addEventListener("click", () => selectAnswer(button, q.correct));
        quiz.appendChild(button);
    });

    updateProgress();
    startTimer();
}

function selectAnswer(selectedBtn, correctAnswer) {
    clearInterval(timer);

    let options = document.querySelectorAll(".option");

    options.forEach(option => {
        option.style.pointerEvents = "none";
        if (option.innerText === correctAnswer) {
            option.classList.add("correct");
        } else if (option === selectedBtn) {
            option.classList.add("wrong");
        }
    });

    if (selectedBtn.innerText === correctAnswer) {
        score++;
    }
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function updateProgress() {
    let percent = ((currentQuestion) / quizData.length) * 100;
    progress.style.width = percent + "%";
}

function showResult() {
    quiz.innerHTML = `<h2>Your Score: ${score} / ${quizData.length}</h2>`;
    nextBtn.style.display = "none";
    restartBtn.style.display = "inline-block";
    progress.style.width = "100%";
}

nextBtn.addEventListener("click", nextQuestion);

restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    nextBtn.style.display = "inline-block";
    restartBtn.style.display = "none";
    loadQuestion();
});

loadQuestion();