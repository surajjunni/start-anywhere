// Run with: npm test
// These check the demo's files. Passing does not mean the demo is safe or helpful.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const REPLIES = require("../replies.js");
const page = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");

test("the demo is tap-only", () => {
  assert.doesNotMatch(page, /<(input|textarea|form)\b|contenteditable/i);
});

test("the page loads replies.js and nothing else", () => {
  const scripts = [...page.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(scripts, ["replies.js"]);
  assert.doesNotMatch(page, /<(link|img|iframe|audio|video|source|object|embed)\b|@import|url\(|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|import\(/i);
});

test("the page saves nothing in the browser", () => {
  assert.doesNotMatch(page, /localStorage|sessionStorage|indexedDB|document\.cookie/);
});

test("the retired matching stays out of the demo", () => {
  assert.doesNotMatch(page + JSON.stringify(REPLIES), /retired-matching|match\.js/);
  assert.deepEqual(Object.keys(REPLIES), ["starts", "choices", "followUps", "support"]);
});

test("every start is complete, with its own id", () => {
  assert.equal(new Set(REPLIES.starts.map(s => s.id)).size, 10);
  for (const start of REPLIES.starts)
    for (const field of ["id", "label", "reply", "stepLabel", "step"])
      assert.ok(start[field], `${start.id} is missing ${field}`);
});

test("support contacts are complete and unchanged", () => {
  assert.deepEqual(REPLIES.support.contacts.map(c => [c.number, c.link]), [
    ["000", "tel:000"],
    ["13 11 14", "tel:131114"],
    ["0477 13 11 14", "sms:0477131114"],
    ["1300 22 4636", "tel:1300224636"],
    ["13 92 76", "tel:139276"],
  ]);
});
