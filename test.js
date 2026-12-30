"use strict";
/* Quick logic tests — run with:  node test.js
 * Stubs the few browser APIs app.js touches at load time, then tests
 * the pure ranking functions. */
const assert = require("node:assert");

global.localStorage = { getItem: () => null, setItem: () => {} };
const stubEl = () => ({
  addEventListener: () => {}, innerHTML: "", style: {},
});
global.document = { getElementById: stubEl };

const { daysLeft, priorityScore, rankTopics } = require("./app.js");

const today = new Date("2026-12-30T10:00:00");

// daysLeft: 4 days ahead, and never below 1 (past exam date).
assert.strictEqual(daysLeft("2027-01-03", today), 4);
assert.strictEqual(daysLeft("2026-12-01", today), 1);

// priorityScore: (31 × 5) ÷ 4 = 38.75
const hard = { weightage: 31, difficulty: 5, examDate: "2027-01-03", done: false };
assert.strictEqual(priorityScore(hard, today), 38.75);

// rankTopics: highest priority first; finished topics sink to the bottom.
const easy = { weightage: 10, difficulty: 1, examDate: "2027-01-20", done: false };
const doneHard = { ...hard, done: true };
const ranked = rankTopics([easy, doneHard, hard], today);
assert.deepStrictEqual(ranked, [hard, easy, doneHard]);

console.log("All tests passed ✔");
