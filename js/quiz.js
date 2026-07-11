// quiz.js — Quiz demo.
// Practises: arrays of objects, tracking state across steps, generating buttons,
// giving feedback, calculating a score, and restarting.

export function initQuiz() {
  // Five original questions. correctIndex points to the right option.
  const questions = [
    {
      question: "Which HTML tag creates the largest heading?",
      options: ["<h6>", "<head>", "<h1>", "<heading>"],
      correctIndex: 2,
    },
    {
      question: "In CSS, which property changes the text colour?",
      options: ["font-color", "color", "text-style", "foreground"],
      correctIndex: 1,
    },
    {
      question: "Which keyword declares a variable that cannot be reassigned?",
      options: ["let", "var", "const", "static"],
      correctIndex: 2,
    },
    {
      question: "What does the CSS 'flex' layout mainly help with?",
      options: [
        "Playing audio",
        "Arranging items in rows or columns",
        "Storing data",
        "Sending network requests",
      ],
      correctIndex: 1,
    },
    {
      question: "Which method adds an event listener to an element?",
      options: [
        "element.onEvent()",
        "element.addEventListener()",
        "element.listen()",
        "element.addEvent()",
      ],
      correctIndex: 1,
    },
  ];

  // State
  let current = 0;
  let score = 0;

  // Elements
  const progressEl = document.getElementById("quizProgress");
  const scoreEl = document.getElementById("quizScore");
  const questionEl = document.getElementById("quizQuestion");
  const optionsEl = document.getElementById("quizOptions");
  const feedbackEl = document.getElementById("quizFeedback");
  const nextBtn = document.getElementById("quizNext");
  const quizArea = document.getElementById("quizArea");
  const resultBox = document.getElementById("quizResult");
  const resultText = document.getElementById("quizResultText");
  const restartBtn = document.getElementById("quizRestart");

  function renderQuestion() {
    const q = questions[current];

    progressEl.textContent = `Question ${current + 1} of ${questions.length}`;
    scoreEl.textContent = `Score: ${score}`;
    questionEl.textContent = q.question;
    feedbackEl.textContent = "";
    feedbackEl.className = "quiz-feedback";
    nextBtn.hidden = true;

    // Build a button for each option
    optionsEl.innerHTML = "";
    q.options.forEach((optionText, index) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.textContent = optionText;
      btn.addEventListener("click", () => handleAnswer(index, btn));
      optionsEl.appendChild(btn);
    });
  }

  function handleAnswer(chosenIndex, chosenBtn) {
    const q = questions[current];
    const optionButtons = optionsEl.querySelectorAll(".quiz-option");

    // Lock all options once an answer is picked
    optionButtons.forEach((btn, index) => {
      btn.disabled = true;
      if (index === q.correctIndex) btn.classList.add("correct");
    });

    if (chosenIndex === q.correctIndex) {
      score++;
      scoreEl.textContent = `Score: ${score}`;
      feedbackEl.textContent = "Correct!";
      feedbackEl.className = "quiz-feedback correct";
    } else {
      chosenBtn.classList.add("wrong");
      feedbackEl.textContent = "Not quite — the correct answer is highlighted.";
      feedbackEl.className = "quiz-feedback wrong";
    }

    nextBtn.hidden = false;
  }

  function goNext() {
    current++;
    if (current < questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }

  function showResult() {
    quizArea.hidden = true;
    resultBox.hidden = false;
    resultText.textContent = `You scored ${score} out of ${questions.length}.`;
  }

  function restart() {
    current = 0;
    score = 0;
    quizArea.hidden = false;
    resultBox.hidden = true;
    renderQuestion();
  }

  nextBtn.addEventListener("click", goNext);
  restartBtn.addEventListener("click", restart);

  renderQuestion();
}
