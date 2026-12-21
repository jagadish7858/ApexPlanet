const questions = [
  {
    q: "Which CSS property is used to create a flexible box layout?",
    options: ["display: grid", "display: flex", "position: relative", "float: left"],
    answer: 1
  },
  {
    q: "Which JavaScript method is used to fetch data from an external API?",
    options: ["getAPI()", "fetch()", "requestData()", "loadURL()"],
    answer: 1
  },
  {
    q: "What does the @media rule in CSS enable?",
    options: ["Audio playback", "Responsive design breakpoints", "Database queries", "JavaScript imports"],
    answer: 1
  },
  {
    q: "Which HTML tag is semantic for the primary content of a document?",
    options: ["<div>", "<span>", "<main>", "<font>"],
    answer: 2
  },
  {
    q: "Which method converts a JSON response into a JavaScript object?",
    options: ["response.text()", "response.parse()", "response.json()", "JSON.stringify()"],
    answer: 2
  }
];

let currentIdx = 0;
let score = 0;

const quizProgress = document.getElementById("quizProgress");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const feedbackText = document.getElementById("feedbackText");
const nextBtn = document.getElementById("nextBtn");
const quizBody = document.getElementById("quizBody");
const quizResult = document.getElementById("quizResult");
const scoreText = document.getElementById("scoreText");
const restartBtn = document.getElementById("restartBtn");

function loadQuestion() {
  const item = questions[currentIdx];
  quizProgress.textContent = `Question ${currentIdx + 1} of ${questions.length}`;
  questionText.textContent = item.q;
  optionsContainer.innerHTML = "";
  feedbackText.textContent = "";
  nextBtn.hidden = true;

  item.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectOption(idx, btn));
    optionsContainer.appendChild(btn);
  });
}

function selectOption(selectedIdx, selectedBtn) {
  const item = questions[currentIdx];
  const allBtns = optionsContainer.querySelectorAll(".option-btn");
  allBtns.forEach((b) => (b.disabled = true));

  if (selectedIdx === item.answer) {
    selectedBtn.classList.add("correct");
    feedbackText.textContent = "Correct!";
    score++;
  } else {
    selectedBtn.classList.add("wrong");
    allBtns[item.answer].classList.add("correct");
    feedbackText.textContent = "Not quite — see the highlighted answer.";
  }
  nextBtn.hidden = false;
}

nextBtn.addEventListener("click", () => {
  currentIdx++;
  if (currentIdx < questions.length) {
    loadQuestion();
  } else {
    quizBody.hidden = true;
    quizResult.hidden = false;
    scoreText.textContent = `You scored ${score} out of ${questions.length}.`;
  }
});

restartBtn.addEventListener("click", () => {
  currentIdx = 0;
  score = 0;
  quizBody.hidden = false;
  quizResult.hidden = true;
  loadQuestion();
});

loadQuestion();

// --- Public API Fetch ---
const fetchJokeBtn = document.getElementById("fetchJokeBtn");
const jokeSetup = document.getElementById("jokeSetup");
const jokePunchline = document.getElementById("jokePunchline");

const fallbackJokes = [
  { setup: "Why do programmers prefer dark mode?", punchline: "Because light attracts bugs." },
  { setup: "How many programmers does it take to change a light bulb?", punchline: "None, that's a hardware problem." },
  { setup: "Why did the developer go broke?", punchline: "Because they used up all their cache." }
];

async function fetchJoke() {
  jokeSetup.textContent = "Loading joke...";
  jokePunchline.textContent = "";
  try {
    const res = await fetch("https://official-joke-api.appspot.com/jokes/programming/random");
    if (!res.ok) throw new Error("API error");
    const data = await res.json();
    const joke = Array.isArray(data) ? data[0] : data;
    jokeSetup.textContent = joke.setup;
    jokePunchline.textContent = joke.punchline;
  } catch (err) {
    const fallback = fallbackJokes[Math.floor(Math.random() * fallbackJokes.length)];
    jokeSetup.textContent = fallback.setup;
    jokePunchline.textContent = fallback.punchline + " (offline fallback)";
  }
}

fetchJokeBtn.addEventListener("click", fetchJoke);
fetchJoke();
