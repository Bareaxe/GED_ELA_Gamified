let level = 1;
let xp = 0;
let xpNeeded = 100;
let lives = 3;
let score = 0;

let activeQuestion = null;
let started = false;

const levelEl = document.getElementById("level");
const xpEl = document.getElementById("xp");
const xpNeededEl = document.getElementById("xpNeeded");
const livesEl = document.getElementById("lives");
const scoreEl = document.getElementById("score");

const categoryLabel = document.getElementById("categoryLabel");
const questionText = document.getElementById("questionText");
const choicesBox = document.getElementById("choicesBox");

const feedbackBox = document.getElementById("feedbackBox");

const startBtn = document.getElementById("startBtn");
const skipBtn = document.getElementById("skipBtn");
const resetBtn = document.getElementById("resetBtn");

const missionTitle = document.getElementById("missionTitle");
const missionText = document.getElementById("missionText");

function updateStats() {
  levelEl.textContent = level;
  xpEl.textContent = xp;
  xpNeededEl.textContent = xpNeeded;
  livesEl.textContent = lives;
  scoreEl.textContent = score;
}

function showFeedback(correct, message) {
  feedbackBox.className = "";
  feedbackBox.style.display = "block";

  if (correct) {
    feedbackBox.classList.add("feedback-box", "feedback-correct");
  } else {
    feedbackBox.classList.add("feedback-box", "feedback-wrong");
  }

  feedbackBox.innerHTML = message;
}

function getMissionText() {
  if (level <= 2) return ["Mission: Beginner Challenge", "Focus on basic main idea and grammar rules."];
  if (level <= 4) return ["Mission: Intermediate Challenge", "Expect tone, inference, and editing traps."];
  return ["Mission: Boss Level", "Hard GED-style reasoning questions. Stay sharp!"];
}

function pickQuestion() {
  const available = questionPool.filter(q => q.difficulty <= level);

  if (available.length === 0) return null;

  return available[Math.floor(Math.random() * available.length)];
}

function loadQuestion() {
  activeQuestion = pickQuestion();

  if (!activeQuestion) {
    questionText.textContent = "No questions available.";
    return;
  }

  const [title, text] = getMissionText();
  missionTitle.textContent = title;
  missionText.textContent = text;

  categoryLabel.textContent = `Category: ${activeQuestion.category}`;
  questionText.textContent = activeQuestion.question;

  choicesBox.innerHTML = "";

  activeQuestion.choices.forEach((choice, index) => {
    const btn = document.createElement("button");
    btn.classList.add("choice-btn");
    btn.textContent = choice;

    btn.addEventListener("click", () => checkAnswer(index));
    choicesBox.appendChild(btn);
  });

  feedbackBox.style.display = "none";
}

function checkAnswer(selectedIndex) {
  if (!started) return;

  const correctIndex = activeQuestion.correct;

  if (selectedIndex === correctIndex) {
    const gainedXP = 25 * level;
    const gainedScore = 100 * level;

    xp += gainedXP;
    score += gainedScore;

    showFeedback(
      true,
      `✅ Correct!<br><br>
       <strong>Explanation:</strong> ${activeQuestion.explanation}<br><br>
       ⭐ You earned <strong>${gainedXP} XP</strong> and <strong>${gainedScore} points</strong>.`
    );

    if (xp >= xpNeeded) {
      xp = xp - xpNeeded;
      level++;
      xpNeeded += 50;

      showFeedback(
        true,
        `🎉 LEVEL UP! You are now Level <strong>${level}</strong>.<br><br>
         Next mission will be harder.`
      );
    }

  } else {
    lives--;

    showFeedback(
      false,
      `❌ Incorrect.<br><br>
       <strong>Correct Answer:</strong> ${activeQuestion.choices[correctIndex]}<br><br>
       <strong>Explanation:</strong> ${activeQuestion.explanation}<br><br>
       ❤️ Lives Remaining: <strong>${lives}</strong>`
    );

    if (lives <= 0) {
      started = false;
      skipBtn.disabled = true;

      showFeedback(
        false,
        `💀 GAME OVER! You ran out of lives.<br><br>
         Final Score: <strong>${score}</strong><br><br>
         Click Reset to try again.`
      );

      questionText.textContent = "Game Over!";
      choicesBox.innerHTML = "";
    }
  }

  updateStats();

  if (lives > 0) {
    setTimeout(loadQuestion, 1600);
  }
}

skipBtn.addEventListener("click", () => {
  if (!started) return;

  lives--;

  showFeedback(
    false,
    `⏭ You skipped the question and lost 1 life.<br><br>
     ❤️ Lives Remaining: <strong>${lives}</strong>`
  );

  updateStats();

  if (lives <= 0) {
    started = false;
    skipBtn.disabled = true;
    questionText.textContent = "Game Over!";
    choicesBox.innerHTML = "";
    return;
  }

  setTimeout(loadQuestion, 1200);
});

startBtn.addEventListener("click", () => {
  started = true;
  skipBtn.disabled = false;
  loadQuestion();
});

resetBtn.addEventListener("click", () => {
  level = 1;
  xp = 0;
  xpNeeded = 100;
  lives = 3;
  score = 0;
  started = false;

  updateStats();

  questionText.textContent = "Click Start to begin your quest!";
  categoryLabel.textContent = "Category: Main Idea";
  choicesBox.innerHTML = "";
  feedbackBox.style.display = "none";

  skipBtn.disabled = true;
  missionTitle.textContent = "Mission: Beginner Challenge";
  missionText.textContent = "Answer questions to earn XP and level up. Lose all lives and you restart!";
});

updateStats();