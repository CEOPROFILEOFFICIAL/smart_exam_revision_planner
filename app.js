"use strict";
/*
 * Smart Exam Revision Planner
 * ---------------------------
 * Problem: before final exams, students have many topics and limited days,
 * and usually revise in the wrong order (easy/low-marks topics first).
 *
 * Solution: every topic gets a priority score, like a priority queue:
 *
 *     priority = (marks weightage × difficulty) ÷ days left until exam
 *
 * Topics are always shown highest-priority first, so today's revision
 * list is simply the top of the list. Data persists in localStorage.
 */

const STORAGE_KEY = "smart-exam-revision-planner:v1";

const form = document.getElementById("topic-form");
const listEl = document.getElementById("topic-list");
const emptyEl = document.getElementById("empty-state");
const statsEl = document.getElementById("stats");
const sampleBtn = document.getElementById("load-sample");

/** Load topics from localStorage (returns [] on first visit / bad data). */
function loadTopics() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTopics(topics) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
}

/** Whole days from today until the exam date (minimum 1, so no ÷0). */
function daysLeft(examDate, today = new Date()) {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const exam = new Date(examDate + "T00:00:00");
  const diff = Math.round((exam - start) / 86_400_000);
  return Math.max(diff, 1);
}

/** Priority score: higher means "revise this first". */
function priorityScore(topic, today = new Date()) {
  return (topic.weightage * topic.difficulty) / daysLeft(topic.examDate, today);
}

/**
 * Return topics sorted for display: unfinished first, each group by
 * priority score descending. Pure function — easy to test.
 */
function rankTopics(topics, today = new Date()) {
  return [...topics].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    return priorityScore(b, today) - priorityScore(a, today);
  });
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function urgencyBadge(days) {
  if (days <= 2) return `<span class="badge urgent">⚠ ${days} day(s) left</span>`;
  if (days <= 7) return `<span class="badge">${days} days left</span>`;
  return `<span class="badge ok">${days} days left</span>`;
}

function render() {
  const topics = loadTopics();
  const ranked = rankTopics(topics);

  // Header statistics
  const doneCount = topics.filter((t) => t.done).length;
  const percent = topics.length ? Math.round((doneCount / topics.length) * 100) : 0;
  statsEl.innerHTML = `
    <div class="stat"><b>${topics.length}</b><span>topics</span></div>
    <div class="stat"><b>${doneCount}</b><span>revised</span></div>
    <div class="stat"><b>${percent}%</b><span>progress</span></div>`;

  emptyEl.style.display = topics.length ? "none" : "block";

  listEl.innerHTML = ranked.map((t) => {
    const days = daysLeft(t.examDate);
    return `
    <li class="topic ${t.done ? "done" : ""}">
      <div class="topic-body">
        <div class="topic-name">${escapeHtml(t.topic)}</div>
        <div class="topic-meta">
          ${escapeHtml(t.subject)} · exam ${escapeHtml(t.examDate)} ${urgencyBadge(days)}<br>
          Weightage ${t.weightage}% · difficulty ${t.difficulty}/5 ·
          priority score <b>${priorityScore(t).toFixed(1)}</b>
        </div>
      </div>
      <div class="topic-actions">
        <button data-action="toggle" data-id="${t.id}">${t.done ? "↩ Undo" : "✓ Revised"}</button>
        <button data-action="delete" data-id="${t.id}">🗑 Delete</button>
      </div>
    </li>`;
  }).join("");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const topic = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    subject: String(data.get("subject")).trim(),
    topic: String(data.get("topic")).trim(),
    examDate: String(data.get("examDate")),
    weightage: Math.min(100, Math.max(1, Number(data.get("weightage")) || 1)),
    difficulty: Math.min(5, Math.max(1, Number(data.get("difficulty")) || 1)),
    done: false,
  };
  if (!topic.subject || !topic.topic || !topic.examDate) return;
  const topics = loadTopics();
  topics.push(topic);
  saveTopics(topics);
  form.reset();
  render();
});

// One delegated listener handles all topic buttons.
listEl.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-action]");
  if (!btn) return;
  let topics = loadTopics();
  if (btn.dataset.action === "toggle") {
    topics = topics.map((t) => (t.id === btn.dataset.id ? { ...t, done: !t.done } : t));
  } else if (btn.dataset.action === "delete") {
    topics = topics.filter((t) => t.id !== btn.dataset.id);
  }
  saveTopics(topics);
  render();
});

// Sample data so a first-time visitor immediately sees how ranking works.
sampleBtn.addEventListener("click", () => {
  const inDays = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  };
  saveTopics([
    { id: "s1", subject: "Database Systems", topic: "ERD + Normalization to 3NF", examDate: inDays(4), weightage: 31, difficulty: 5, done: false },
    { id: "s2", subject: "Database Systems", topic: "Relational Algebra & Calculus", examDate: inDays(4), weightage: 23, difficulty: 4, done: false },
    { id: "s3", subject: "Database Systems", topic: "Transactions & Two-Phase Locking", examDate: inDays(4), weightage: 15, difficulty: 3, done: false },
    { id: "s4", subject: "Data Structures", topic: "Trees: BST, AVL rotations", examDate: inDays(9), weightage: 25, difficulty: 4, done: false },
    { id: "s5", subject: "Data Structures", topic: "Sorting algorithms comparison", examDate: inDays(9), weightage: 15, difficulty: 2, done: true },
  ]);
  render();
});

render();

// Exported only for the Node.js test file; ignored in the browser.
if (typeof module !== "undefined") {
  module.exports = { daysLeft, priorityScore, rankTopics };
}
