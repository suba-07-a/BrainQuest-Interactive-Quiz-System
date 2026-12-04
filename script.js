const TIME_PER_QUESTION = 20; // seconds
const $ = (id) => document.getElementById(id);

let topic, questions, current, score, timeLeft, timerId, answers;

// localStorage can be blocked in some browsers, so wrap it safely
function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

function showScreen(id) {
  ["homeScreen", "quizScreen", "resultScreen"].forEach((s) => $(s).classList.toggle("hidden", s !== id));
}

// Shuffle a copy of an array (Fisher-Yates)
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showHome() {
  clearInterval(timerId);
  const box = $("topicList");
  box.innerHTML = "";
  quizData.forEach((t) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "topic";
    const best = load("best_" + t.topic);
    btn.innerHTML = `<span class="icon">${t.icon}</span><strong>${t.topic}</strong>
      <small>${t.questions.length} questions · Best: ${best === null ? "-" : best + "/" + t.questions.length}</small>`;
    btn.addEventListener("click", () => startQuiz(t));
    box.appendChild(btn);
  });
  showScreen("homeScreen");
}

function startQuiz(t) {
  topic = t;
  // Shuffle question order and option order every attempt
  questions = shuffle(t.questions).map((item) => {
    const options = shuffle(item.options);
    return { q: item.q, options, answer: options.indexOf(item.options[item.answer]) };
  });
  current = 0;
  score = 0;
  answers = [];
  $("topicName").textContent = `${t.icon} ${t.topic}`;
  showScreen("quizScreen");
  showQuestion();
}

function showQuestion() {
  const item = questions[current];
  $("counter").textContent = `Question ${current + 1} of ${questions.length}`;
  $("progressBar").style.width = (current / questions.length) * 100 + "%";
  $("question").textContent = item.q;
  $("feedback").textContent = "";
  $("nextBtn").disabled = true;
  $("nextBtn").textContent = current === questions.length - 1 ? "Finish ✔" : "Next ➜";

  const box = $("options");
  box.innerHTML = "";
  item.options.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.textContent = text; // textContent shows tags like <a> as text
    btn.addEventListener("click", () => selectAnswer(i));
    box.appendChild(btn);
  });
  startTimer();
}

function startTimer() {
  clearInterval(timerId);
  timeLeft = TIME_PER_QUESTION;
  $("timer").textContent = `⏱ ${timeLeft}s`;
  timerId = setInterval(() => {
    timeLeft--;
    $("timer").textContent = `⏱ ${timeLeft}s`;
    if (timeLeft <= 0) selectAnswer(-1); // time over
  }, 1000);
}

function selectAnswer(choice) {
  clearInterval(timerId);
  const item = questions[current];
  const correct = choice === item.answer;
  if (correct) score++;
  answers[current] = choice;

  [...$("options").children].forEach((btn, i) => {
    btn.disabled = true;
    if (i === item.answer) btn.classList.add("correct");
    else if (i === choice) btn.classList.add("wrong");
  });

  $("feedback").textContent = correct ? "✅ Correct!" : choice === -1 ? "⌛ Time's up!" : "❌ Wrong answer";
  $("nextBtn").disabled = false;
}

function nextQuestion() {
  current++;
  if (current < questions.length) showQuestion();
  else showResult();
}

function showResult() {
  clearInterval(timerId);
  const total = questions.length;
  const percent = Math.round((score / total) * 100);
  const name = $("playerName").value.trim() || "Player";
  const key = "best_" + topic.topic;
  if (score > Number(load(key) || 0) || load(key) === null) save(key, score);

  const message = percent >= 80 ? "🏆 Excellent" : percent >= 50 ? "👍 Good job" : "📚 Keep practising";
  $("resultTitle").textContent = `${message}, ${name}!`;
  $("score").textContent = `${score} / ${total}`;
  const skipped = answers.filter((a) => a === -1).length;
  $("summary").textContent = `${percent}% · Correct: ${score} · Wrong: ${total - score - skipped} · Timed out: ${skipped}`;

  const review = $("review");
  review.innerHTML = "";
  questions.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "review " + (answers[i] === item.answer ? "correct" : "wrong");
    const lines = [
      `${i + 1}. ${item.q}`,
      `Your answer: ${answers[i] === -1 ? "Not answered" : item.options[answers[i]]}`,
      `Correct answer: ${item.options[item.answer]}`
    ];
    lines.forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      div.appendChild(p);
    });
    review.appendChild(div);
  });
  showScreen("resultScreen");
}

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  $("themeBtn").textContent = dark ? "☀️ Light" : "🌙 Dark";
  save("theme", dark ? "dark" : "light");
}

$("nextBtn").addEventListener("click", nextQuestion);
$("quitBtn").addEventListener("click", showHome);
$("homeBtn").addEventListener("click", showHome);
$("retryBtn").addEventListener("click", () => startQuiz(topic));
$("themeBtn").addEventListener("click", () => setTheme(!document.body.classList.contains("dark")));

// Keyboard shortcuts: 1-4 to answer, Enter for next
document.addEventListener("keydown", (e) => {
  if ($("quizScreen").classList.contains("hidden")) return;
  const buttons = $("options").children;
  const i = Number(e.key) - 1;
  if (buttons[i] && !buttons[i].disabled) selectAnswer(i);
  else if (e.key === "Enter" && !$("nextBtn").disabled && e.target.tagName !== "BUTTON") nextQuestion();
});

setTheme(load("theme") === "dark");
showHome();
