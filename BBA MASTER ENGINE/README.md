# 🏆 OB MCQ Competition Quiz

A **competition-style Organizational Behavior (OB) MCQ quiz** web app with 100 questions, live timer, instant feedback, and detailed weakness analysis.

---

## ✅ Completed Features

### 🎮 Competition Interface
- Dark-themed, professional competition UI
- Gradient accents with smooth animations
- Fully responsive (mobile + desktop)

### 📝 Quiz Engine
- **100 OB MCQ questions** covering 18 topics
- Questions presented one-by-one in sequence
- **4 multiple choice options** per question (A / B / C / D)
- Click options OR press keyboard keys `A`, `B`, `C`, `D` instantly
- Press `Enter` to go to next question
- Press `S` to skip a question

### ⏱️ Timer
- **90-minute countdown timer** (competition style)
- Color changes: Yellow (< 10 min), Red + pulse (< 5 min)
- Auto-submits when time runs out

### 📊 Live Tracking
- Live correct answer counter in top bar
- Progress bar fills as you advance
- Mini dot indicators showing correct (green) / wrong (red) / skipped (orange) per question

### 💬 Instant Feedback
- After each answer: shows ✅ Correct or ❌ Wrong with correct answer highlighted
- Skipped questions reveal the correct answer immediately

### 🏁 Results Screen
- Animated score circle with percentage
- Total **Correct / Wrong / Skipped / Time Taken** statistics
- **Grade with emoji** based on score (Outstanding / Excellent / Good / Average / Needs Improvement)

### 📉 Weakness Analysis
- **Topic-wise performance breakdown** with animated progress bars
- Color-coded: Green (≥70%) / Orange (40-69%) / Red (<40%)
- Highlights weak topics requiring improvement
- Sorted worst-to-best for easy identification

### 🔍 Wrong Answers Review
- Full list of every wrong or skipped question
- Shows your answer vs. the correct answer
- Helps pinpoint specific gaps in knowledge

---

## 📚 Topics Covered (18 Topics)

| # | Topic | Questions |
|---|-------|-----------|
| 1 | Introduction to OB | 6 |
| 2 | Personality & Individual Differences | 8 |
| 3 | Perception & Attribution | 7 |
| 4 | Motivation | 9 |
| 5 | Emotions & Attitudes | 6 |
| 6 | Groups & Teams | 7 |
| 7 | Leadership | 7 |
| 8 | Power & Politics | 5 |
| 9 | Conflict & Negotiation | 5 |
| 10 | Organizational Structure | 5 |
| 11 | Organizational Culture | 5 |
| 12 | Communication | 5 |
| 13 | Decision Making | 5 |
| 14 | Organizational Change | 5 |
| 15 | Stress & Work-Life Balance | 5 |
| 16 | Learning & Reinforcement | 4 |
| 17 | Job Design & HRM | 3 |
| 18 | Ethics in OB | 3 |

---

## 🗂️ File Structure

```
index.html          — Main HTML (all 3 screens)
css/style.css       — All styles (dark theme, animations, responsive)
js/questions.js     — 100 MCQ questions with answers & topics
js/quiz.js          — Quiz engine (timer, scoring, rendering, results)
```

## 🚀 How to Use

1. Open `index.html` in any browser
2. Click **START QUIZ**
3. Answer questions by clicking options or pressing `A/B/C/D`
4. View instant feedback after each answer
5. Complete all 100 questions or wait for timer to end
6. See your full results, score, and weakness analysis

---

## 🔧 Recommended Next Steps

- Upload actual PDF questions from OB MCQ.pdf and replace/extend questions array
- Add question shuffle mode for re-attempt variety
- Add a "Practice Mode" (untimed, unlimited retries)
- Save scores locally (localStorage) for progress tracking
- Add difficulty levels (Easy / Medium / Hard)
