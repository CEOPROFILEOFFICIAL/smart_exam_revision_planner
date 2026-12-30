# 📚 Smart Exam Revision Planner

A free, no-login web app that tells students **what to revise first** before
final exams.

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

## Roadmap

- [ ] Spaced-repetition reminders (revise again after 1 / 3 / 7 days)
- [ ] Daily study-time budget split across top topics
- [ ] Export / import plan as JSON to share with classmates
- [ ] Deploy live (Vercel / GitHub Pages)

---

Built by **Muskan Arifee**, BCS student at COMSATS University Abbottabad.
