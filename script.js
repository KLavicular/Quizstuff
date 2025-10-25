const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Paris", "Madrid", "Rome"],
    answer: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Venus", "Mars", "Jupiter"],
    answer: "Mars"
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Tolstoy", "Dickens", "Shakespeare", "Hemingway"],
    answer: "Shakespeare"
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Pacific", "Arctic"],
    answer: "Pacific"
  }
];

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionEl.textContent = currentQuestion.question;
  optionsEl.innerHTML = "";

  currentQuestion.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option-btn");
    btn.onclick = () => selectAnswer(btn, currentQuestion.answer);
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(selectedBtn, correctAnswer) {
  const allButtons = document.querySelectorAll(".option-btn");
  allButtons.forEach(btn => btn.disabled = true);

  if (selectedBtn.textContent === correctAnswer) {
    selectedBtn.style.background = "#4CAF50"; // green
    score++;
  } else {
    selectedBtn.style.background = "#e74c3c"; // red
  }

  nextBtn.classList.remove("hide");
}

nextBtn.onclick = () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    nextBtn.classList.add("hide");
    showQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  document.getElementById("question-container").classList.add("hide");
  resultEl.classList.remove("hide");
  scoreEl.textContent = `${score} / ${questions.length}`;
}

restartBtn.onclick = () => {
  currentQuestionIndex = 0;
  score = 0;
  resultEl.classList.add("hide");
  document.getElementById("question-container").classList.remove("hide");
  nextBtn.classList.add("hide");
  showQuestion();
};

showQuestion();