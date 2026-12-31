<div align="center">

# 📚 Smart Exam Revision Planner

### *Revise the right topic first — every time.*

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![No Dependencies](https://img.shields.io/badge/Dependencies-None-brightgreen?style=for-the-badge)

</div>

A free, no-login web app that tells students **what to revise first** before
final exams.

## 🚀 Live demo

**[smart-exam-revision-planner.vercel.app](https://smart-exam-revision-planner.vercel.app)**
— open it, add your topics (or load the sample data), and today's revision
list builds itself. Nothing to install, no account needed.

## The problem

Before finals, a student has many topics and only a few days. Most students
revise in the wrong order — starting with easy or low-marks topics — and run
out of time for the topics that carry the most marks.

## The solution

Every topic gets a **priority score**, the same idea as a priority queue in
Data Structures:

```
priority = (marks weightage × difficulty) ÷ days left until the exam
```

Topics are always listed highest-priority first, so today's revision list is
simply the top of the list. As the exam gets closer, scores rise automatically
and urgent topics float to the top.

## Features

- Add topics with subject, exam date, marks weightage (%) and difficulty (1–5)
- Automatic priority ranking with urgency badges (⚠ 2 days or less)
- Mark topics as revised; finished topics sink to the bottom
- Progress statistics: total topics, revised count, percentage complete
- One-click sample data (Database Systems + Data Structures finals)
- Data saved in the browser with `localStorage` — works offline, no account
- Mobile-friendly, accessible labels, XSS-safe rendering of user input

## How to run

No build step and no dependencies. Either:

1. Open `index.html` directly in any browser, **or**
2. Serve the folder: `python3 -m http.server 8000` then visit
   <http://localhost:8000>

## Tests

The ranking logic is covered by a small Node.js test file:

```bash
node test.js   # → All tests passed ✔
```

## Tech stack

HTML5 · CSS3 (custom properties, responsive grid) · Vanilla JavaScript
(ES6+, `localStorage`, event delegation, pure testable functions)

## Project structure

```
smart_exam_revision_planner/
├── index.html    # Page structure: add-topic form + revision list
├── styles.css    # Responsive styling (custom properties, grid)
├── app.js        # Priority scoring, ranking, localStorage, rendering
└── test.js       # Node.js tests for the ranking logic
```

## Roadmap

- [ ] Spaced-repetition reminders (revise again after 1 / 3 / 7 days)
- [ ] Daily study-time budget split across top topics
- [ ] Export / import plan as JSON to share with classmates
- [x] Deploy live on Vercel

---

Built by **[Chaudhary Muhammad Ahmad](https://github.com/CEOPROFILEOFFICIAL)** — BCS student at COMSATS University Abbottabad.

⭐ If this helps your revision, consider giving it a star!
