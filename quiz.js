// Unlimited on-demand question generator

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createQuestion() {
  const a = Math.floor(Math.random() * 20) + 1;
  const b = Math.floor(Math.random() * 20) + 1;
  const ops = ["+", "-", "*"];
  const op = ops[Math.floor(Math.random() * ops.length)];

  let answer;
  if (op === "+") answer = a + b;
  if (op === "-") answer = a - b;
  if (op === "*") answer = a * b;

  // generate distinct distractors
  const candidates = new Set();
  candidates.add(answer);
  while (candidates.size < 4) {
    const delta = Math.floor(Math.random() * 7) - 3; // -3..3
    const val = answer + (delta === 0 ? 4 : delta);
    candidates.add(val);
  }

  const choicesArr = Array.from(candidates).map(String);
  shuffle(choicesArr);

  return {
    question: `${a} ${op} ${b} = ?`,
    choices: choicesArr,
    answer: answer.toString()
  };
}

// Persisted progress
let score = parseInt(localStorage.getItem('correct')) || 0;
let taken = parseInt(localStorage.getItem('taken')) || 0;

let currentQuestion = null;

function renderQuestion(q) {
  document.getElementById("question").textContent = q.question;
  const choicesDiv = document.getElementById("choices");
  choicesDiv.innerHTML = "";

  q.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.onclick = () => selectAnswer(choice);
    choicesDiv.appendChild(btn);
  });
}

function loadQuestion() {
  currentQuestion = createQuestion();
  renderQuestion(currentQuestion);
}

function selectAnswer(choice) {
  taken += 1;
  localStorage.setItem('taken', taken);

  if (choice === currentQuestion.answer) {
    score += 1;
    localStorage.setItem('correct', score);
  }

  // brief feedback then load next question
  const choicesDiv = document.getElementById("choices");
  Array.from(choicesDiv.children).forEach(btn => btn.disabled = true);

  // highlight correct/incorrect
  Array.from(choicesDiv.children).forEach(btn => {
    if (btn.textContent === currentQuestion.answer) btn.style.background = '#4CAF50';
    else if (btn.textContent === choice) btn.style.background = '#f44336';
  });

  setTimeout(() => {
    loadQuestion();
  }, 600);
}

function finishQuiz() {
  alert(`Session summary:\nQuizzes answered: ${taken}\nCorrect answers: ${score}`);
}

// wire finish button (existing in HTML)
const finishBtn = document.getElementById('next-btn');
if (finishBtn) {
  finishBtn.textContent = 'Finish';
  finishBtn.onclick = finishQuiz;
}

// Show results and clear progress when leaving the site
window.addEventListener('beforeunload', function (e) {
  // Only show if user has answered at least one question
  if (taken > 0) {
    alert(`Session summary:\nQuizzes answered: ${taken}\nCorrect answers: ${score}`);
    localStorage.removeItem('taken');
    localStorage.removeItem('correct');
  }
  // No need to set e.returnValue for alert
});

// Start by loading the first question
loadQuestion();
