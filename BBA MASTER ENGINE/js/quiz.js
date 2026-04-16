// =============================================
//   OB MCQ COMPETITION QUIZ — MAIN LOGIC
// =============================================

// ── State ───────────────────────────────────────────────────────────
let state = {
  questions: [],          // shuffled subset (all 100)
  currentIndex: 0,
  answers: [],            // { questionId, chosen, correct, topic, isSkip }
  timer: null,
  timeLeft: 90 * 60,      // 90 minutes in seconds
  startTime: null,
  answered: false
};

// ── Start Quiz ───────────────────────────────────────────────────────
function startQuiz() {
  state.questions = [...QUESTIONS]; // use all 100 in order
  state.currentIndex = 0;
  state.answers = [];
  state.timeLeft = 90 * 60;
  state.answered = false;
  state.startTime = Date.now();

  showScreen('screen-quiz');
  buildDots();
  renderQuestion();
  startTimer();
}

// ── Show Screen ──────────────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

// ── Timer ────────────────────────────────────────────────────────────
function startTimer() {
  clearInterval(state.timer);
  updateTimerDisplay();
  state.timer = setInterval(() => {
    state.timeLeft--;
    updateTimerDisplay();
    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      finishQuiz();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(state.timeLeft / 60);
  const s = state.timeLeft % 60;
  const display = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  document.getElementById('timer-display').textContent = display;

  const box = document.getElementById('timer-box');
  box.className = 'timer-box';
  if (state.timeLeft <= 300) box.classList.add('danger');
  else if (state.timeLeft <= 600) box.classList.add('warning');
}

// ── Build Dot Navigation ─────────────────────────────────────────────
function buildDots() {
  const container = document.getElementById('q-dots');
  container.innerHTML = '';
  state.questions.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'q-dot' + (i === 0 ? ' current' : '');
    dot.id = `dot-${i}`;
    container.appendChild(dot);
  });
}

function updateDot(index, type) {
  const dot = document.getElementById(`dot-${index}`);
  if (!dot) return;
  dot.className = 'q-dot';
  if (type === 'correct') dot.classList.add('answered-correct');
  else if (type === 'wrong') dot.classList.add('answered-wrong');
  else if (type === 'skip') dot.classList.add('answered-skip');
}

function setCurrentDot(index) {
  document.querySelectorAll('.q-dot').forEach(d => d.classList.remove('current'));
  const dot = document.getElementById(`dot-${index}`);
  if (dot) dot.classList.add('current');
}

// ── Render Question ──────────────────────────────────────────────────
function renderQuestion() {
  const q = state.questions[state.currentIndex];
  state.answered = false;

  // Header
  document.getElementById('q-number').textContent = `Q${state.currentIndex + 1}`;
  document.getElementById('q-topic').textContent = q.topic;
  document.getElementById('q-text').textContent = q.question;

  // Progress
  const pct = ((state.currentIndex + 1) / state.questions.length) * 100;
  document.getElementById('progress-bar').style.width = pct + '%';

  // Options
  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.id = `opt-${i}`;
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${opt}</span>`;
    btn.onclick = () => selectAnswer(i);
    grid.appendChild(btn);
  });

  // Feedback hidden
  const fb = document.getElementById('feedback-box');
  fb.style.display = 'none';
  fb.className = 'feedback-box';

  // Next button
  const nextBtn = document.getElementById('btn-next');
  nextBtn.disabled = true;
  nextBtn.textContent = '';
  const isLast = state.currentIndex === state.questions.length - 1;
  nextBtn.innerHTML = isLast
    ? `Finish <i class="fas fa-flag-checkered"></i>`
    : `Next <i class="fas fa-arrow-right"></i>`;

  // Card animation
  const card = document.getElementById('question-card');
  card.style.animation = 'none';
  void card.offsetWidth;
  card.style.animation = 'fadeUp 0.35s ease';

  setCurrentDot(state.currentIndex);
}

// ── Select Answer ────────────────────────────────────────────────────
function selectAnswer(chosenIndex) {
  if (state.answered) return;
  state.answered = true;

  const q = state.questions[state.currentIndex];
  const isCorrect = chosenIndex === q.answer;
  const letters = ['A', 'B', 'C', 'D'];

  // Disable all options
  document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = true);

  // Style buttons
  document.getElementById(`opt-${chosenIndex}`).classList.add(isCorrect ? 'correct' : 'wrong');
  if (!isCorrect) {
    document.getElementById(`opt-${q.answer}`).classList.add('correct');
  }

  // Record answer
  state.answers.push({
    questionIndex: state.currentIndex,
    questionId: q.id,
    question: q.question,
    options: q.options,
    chosen: chosenIndex,
    correctAnswer: q.answer,
    topic: q.topic,
    isCorrect,
    isSkip: false
  });

  // Update dot
  updateDot(state.currentIndex, isCorrect ? 'correct' : 'wrong');

  // Show feedback
  showFeedback(isCorrect, chosenIndex, q);

  // Update live score
  const correct = state.answers.filter(a => a.isCorrect && !a.isSkip).length;
  document.getElementById('live-correct').textContent = correct;

  // Enable next
  document.getElementById('btn-next').disabled = false;
}

// ── Skip Question ────────────────────────────────────────────────────
function skipQuestion() {
  if (state.answered) { nextQuestion(); return; }

  state.answered = true;
  const q = state.questions[state.currentIndex];

  state.answers.push({
    questionIndex: state.currentIndex,
    questionId: q.id,
    question: q.question,
    options: q.options,
    chosen: -1,
    correctAnswer: q.answer,
    topic: q.topic,
    isCorrect: false,
    isSkip: true
  });

  document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = true);
  document.getElementById(`opt-${q.answer}`).classList.add('correct');
  updateDot(state.currentIndex, 'skip');

  // Show feedback
  const fb = document.getElementById('feedback-box');
  fb.className = 'feedback-box skipped-fb';
  fb.style.display = 'flex';
  fb.innerHTML = `
    <div class="feedback-icon">⏭️</div>
    <div class="fb-content">
      <div class="feedback-msg">Skipped</div>
      <div class="feedback-explain">Correct answer: <strong>${['A','B','C','D'][q.answer]}. ${q.options[q.answer]}</strong></div>
    </div>`;

  document.getElementById('btn-next').disabled = false;
}

// ── Show Feedback ─────────────────────────────────────────────────────
function showFeedback(isCorrect, chosen, q) {
  const fb = document.getElementById('feedback-box');
  fb.className = 'feedback-box ' + (isCorrect ? 'correct-fb' : 'wrong-fb');
  fb.style.display = 'flex';
  const letters = ['A', 'B', 'C', 'D'];

  if (isCorrect) {
    fb.innerHTML = `
      <div class="feedback-icon">✅</div>
      <div class="fb-content">
        <div class="feedback-msg">Correct! Well done!</div>
        <div class="feedback-explain">You chose: <strong>${letters[chosen]}. ${q.options[chosen]}</strong></div>
      </div>`;
  } else {
    fb.innerHTML = `
      <div class="feedback-icon">❌</div>
      <div class="fb-content">
        <div class="feedback-msg">Wrong Answer</div>
        <div class="feedback-explain">
          Your answer: <span style="color:#f87171">${letters[chosen]}. ${q.options[chosen]}</span><br/>
          Correct answer: <span style="color:#4ade80"><strong>${letters[q.answer]}. ${q.options[q.answer]}</strong></span>
        </div>
      </div>`;
  }
}

// ── Next Question ─────────────────────────────────────────────────────
function nextQuestion() {
  if (!state.answered) return;

  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex++;
    renderQuestion();
    // Auto-scroll to top of quiz body
    document.querySelector('.quiz-body').scrollTop = 0;
  } else {
    finishQuiz();
  }
}

// ── Keyboard Shortcuts ────────────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  const activeScreen = document.querySelector('.screen.active');
  if (!activeScreen || activeScreen.id !== 'screen-quiz') return;

  const key = e.key.toUpperCase();
  if (!state.answered) {
    if (key === 'A') selectAnswer(0);
    else if (key === 'B') selectAnswer(1);
    else if (key === 'C') selectAnswer(2);
    else if (key === 'D') selectAnswer(3);
  }
  if (key === 'ENTER' && state.answered) nextQuestion();
  if (key === 'S' && !state.answered) skipQuestion();
});

// ── Finish Quiz ──────────────────────────────────────────────────────
function finishQuiz() {
  clearInterval(state.timer);
  const timeTaken = 90 * 60 - state.timeLeft;

  // Pad any unvisited questions as skips
  state.questions.forEach((q, i) => {
    const exists = state.answers.find(a => a.questionIndex === i);
    if (!exists) {
      state.answers.push({
        questionIndex: i,
        questionId: q.id,
        question: q.question,
        options: q.options,
        chosen: -1,
        correctAnswer: q.answer,
        topic: q.topic,
        isCorrect: false,
        isSkip: true
      });
    }
  });

  showResults(timeTaken);
}

// ── Show Results ──────────────────────────────────────────────────────
function showResults(timeTaken) {
  showScreen('screen-results');

  const total    = state.answers.length;
  const correct  = state.answers.filter(a => a.isCorrect).length;
  const wrong    = state.answers.filter(a => !a.isCorrect && !a.isSkip).length;
  const skipped  = state.answers.filter(a => a.isSkip).length;
  const pct      = Math.round((correct / total) * 100);

  // Grade & Trophy
  let grade, emoji;
  if (pct >= 90)      { grade = "Outstanding! 🏆 Top Performer";  emoji = "🥇"; }
  else if (pct >= 75) { grade = "Excellent! Great Work";           emoji = "🏆"; }
  else if (pct >= 60) { grade = "Good! Keep Practicing";           emoji = "🎯"; }
  else if (pct >= 45) { grade = "Average — More Study Needed";     emoji = "📚"; }
  else                { grade = "Needs Improvement — Keep Going!"; emoji = "💪"; }

  document.getElementById('trophy-anim').textContent = emoji;
  document.getElementById('results-grade').textContent = grade;
  document.getElementById('res-correct').textContent = correct;
  document.getElementById('res-wrong').textContent = wrong;
  document.getElementById('res-skipped').textContent = skipped;

  // Time taken
  const tm = Math.floor(timeTaken / 60);
  const ts = timeTaken % 60;
  document.getElementById('res-time').textContent = `${String(tm).padStart(2,'0')}:${String(ts).padStart(2,'0')}`;

  // Score percentage
  document.getElementById('score-pct').textContent = pct + '%';

  // Animate arc
  setTimeout(() => {
    const arc = document.getElementById('score-arc');
    const circumference = 339.3;
    const offset = circumference - (pct / 100) * circumference;
    arc.style.transition = 'stroke-dashoffset 1.5s ease';
    arc.style.strokeDashoffset = offset;
  }, 300);

  // Topic Analysis
  buildTopicAnalysis();

  // Wrong/Skipped Review
  buildReviewList();
}

// ── Topic Analysis ────────────────────────────────────────────────────
function buildTopicAnalysis() {
  const topicMap = {};

  state.answers.forEach(a => {
    if (!topicMap[a.topic]) topicMap[a.topic] = { correct: 0, total: 0 };
    topicMap[a.topic].total++;
    if (a.isCorrect) topicMap[a.topic].correct++;
  });

  const grid = document.getElementById('analysis-grid');
  grid.innerHTML = '';

  // Sort by performance (worst first)
  const sorted = Object.entries(topicMap).sort((a, b) => {
    const pctA = a[1].correct / a[1].total;
    const pctB = b[1].correct / b[1].total;
    return pctA - pctB;
  });

  sorted.forEach(([topic, data]) => {
    const pct = Math.round((data.correct / data.total) * 100);
    let cls = pct >= 70 ? 'good' : pct >= 40 ? 'average' : 'bad';

    const row = document.createElement('div');
    row.className = 'topic-row';
    row.innerHTML = `
      <div class="topic-header">
        <span class="topic-name">${topic}</span>
        <span class="topic-score ${cls}">${data.correct}/${data.total} (${pct}%)</span>
      </div>
      <div class="topic-bar-bg">
        <div class="topic-bar-fill ${cls}" style="width:0%" data-width="${pct}%"></div>
      </div>`;
    grid.appendChild(row);
  });

  // Animate bars
  setTimeout(() => {
    document.querySelectorAll('.topic-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.width;
    });
  }, 400);

  // Weakness message
  const weak = sorted.filter(([, d]) => (d.correct / d.total) < 0.5);
  if (weak.length > 0) {
    const weakDiv = document.createElement('div');
    weakDiv.style.cssText = 'margin-top:16px; padding:14px 16px; background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.3); border-radius:12px; font-size:13px; color:#fca5a5;';
    weakDiv.innerHTML = `<strong style="color:#f87171;"><i class="fas fa-exclamation-triangle"></i> Areas needing improvement:</strong> ${weak.map(([t]) => t).join(' • ')}`;
    grid.appendChild(weakDiv);
  } else {
    const goodDiv = document.createElement('div');
    goodDiv.style.cssText = 'margin-top:16px; padding:14px 16px; background:rgba(34,197,94,0.1); border:1px solid rgba(34,197,94,0.3); border-radius:12px; font-size:13px; color:#86efac;';
    goodDiv.innerHTML = `<strong style="color:#4ade80;"><i class="fas fa-check-circle"></i> Great performance!</strong> You scored above 50% in all topics!`;
    grid.appendChild(goodDiv);
  }
}

// ── Wrong/Skipped Review ──────────────────────────────────────────────
function buildReviewList() {
  const container = document.getElementById('review-list');
  container.innerHTML = '';

  const failed = state.answers.filter(a => !a.isCorrect);

  if (failed.length === 0) {
    container.innerHTML = `<p style="color:#4ade80; text-align:center; font-weight:600; padding:20px;"><i class="fas fa-trophy"></i> Perfect Score! No wrong answers!</p>`;
    return;
  }

  const letters = ['A', 'B', 'C', 'D'];

  failed.forEach(a => {
    const div = document.createElement('div');
    div.className = `review-item${a.isSkip ? ' skipped-item' : ''}`;

    const chosenText = a.isSkip
      ? `<span class="review-skip-label">⏭️ Skipped</span>`
      : `<span class="review-your">❌ Your answer: ${letters[a.chosen]}. ${a.options[a.chosen]}</span>`;

    div.innerHTML = `
      <div class="review-q">
        <span class="qnum">Q${a.questionIndex + 1}</span>${a.question}
      </div>
      <div class="review-answers">
        ${chosenText}
        <span class="review-correct">✅ Correct: ${letters[a.correctAnswer]}. ${a.options[a.correctAnswer]}</span>
      </div>`;
    container.appendChild(div);
  });
}

// ── Restart & Home ────────────────────────────────────────────────────
function restartQuiz() {
  startQuiz();
}

function goHome() {
  clearInterval(state.timer);
  showScreen('screen-home');
}
