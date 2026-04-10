const texts = {
  easy: [
    "The quick brown fox jumps over the lazy dog.",
    "Hello world this is a simple typing test.",
    "Practice makes perfect so keep typing every day."
  ],
  medium: [
    "In the middle of difficulty lies opportunity.",
    "The only way to do great work is to love what you do.",
    "Success is not final, failure is not fatal.",
    "Code is like humor. When you have to explain it, it's bad."
  ],
  hard: [
    "JavaScript is a versatile language used for both frontend and backend development with amazing frameworks.",
    "CSS Grid and Flexbox revolutionized modern web layout techniques in recent years.",
    "The DOM represents the document as nodes and objects so JavaScript can manipulate it dynamically."
  ]
};

let currentText = "";
let startTime, endTime, timerInterval;
let charIndex = 0;

const textDisplay = document.getElementById("text-display");
const inputField = document.getElementById("input-field");
const timerEl = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const progressBar = document.getElementById("progress-bar");
const resetBtn = document.getElementById("reset-btn");
const difficultySelect = document.getElementById("difficulty");
const themeToggle = document.getElementById("theme-toggle");
const modal = document.getElementById("result-modal");
const finalWpm = document.getElementById("final-wpm");
const finalAcc = document.getElementById("final-acc");
const finalTime = document.getElementById("final-time");

function loadNewText() {
  const level = difficultySelect.value;
  const pool = texts[level];
  currentText = pool[Math.floor(Math.random() * pool.length)];
  textDisplay.innerHTML = currentText.split("").map(char => 
   ` <span>${char === " " ? "&nbsp;" : char}</span>`
  ).join("");
  resetTest();
}

function resetTest() {
  clearInterval(timerInterval);
  charIndex = 0;
  inputField.value = "";
  inputField.disabled = false;
  timerEl.textContent = "60";
  wpmEl.textContent = "--";
  accuracyEl.textContent = "--";
  progressBar.style.width = "0%";
  textDisplay.querySelectorAll("span")[charIndex]?.classList.add("current");
  modal.style.display = "none";
}

function startTimer() {
  let timeLeft = 60;
  timerEl.textContent = timeLeft;
  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      endTest();
    }
  }, 1000);
}

function calculateStats() {
  const timeTaken = (endTime - startTime) / 1000 / 60; // minutes
  const wordsTyped = inputField.value.trim().split(" ").length;
  const wpm = Math.round(wordsTyped / timeTaken);

  let correctChars = 0;
  const typed = inputField.value;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === currentText[i]) correctChars++;
  }
  const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 0;

  return { wpm, accuracy };
}

function endTest() {
  clearInterval(timerInterval);
  inputField.disabled = true;
  const { wpm, accuracy } = calculateStats();
  
  finalWpm.textContent = wpm;
  finalAcc.textContent = accuracy;
  finalTime.textContent = Math.round((endTime - startTime) / 1000);
  modal.style.display = "flex";
}

inputField.addEventListener("input", () => {
  const typed = inputField.value;
  const lastChar = typed[typed.length - 1];

  if (!startTime) {
    startTime = new Date();
    startTimer();
  }

  // Highlight current char
  textDisplay.querySelectorAll("span").forEach((span, i) => {
    span.classList.remove("current", "correct", "incorrect");
    if (i < typed.length) {
      span.classList.add(typed[i] === currentText[i] ? "correct" : "incorrect");
    }
    if (i === typed.length) span.classList.add("current");
  });

  // Progress bar
  progressBar.style.width = `${(typed.length / currentText.length) * 100}%`;

  // Calculate live stats
  if (typed.length > 0) {
    endTime = new Date();
    const { wpm, accuracy } = calculateStats();
    wpmEl.textContent = wpm;
    accuracyEl.textContent = accuracy;
  }

  // Finished?
  if (typed === currentText) {
    endTime = new Date();
    endTest();
  }
});

// Event Listeners
resetBtn.addEventListener("click", loadNewText);
difficultySelect.addEventListener("change", loadNewText);
document.getElementById("close-modal").addEventListener("click", () => modal.style.display = "none");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light") ? "Light Mode" : "Dark Mode";
});
// Init
loadNewText();
inputField.focus();