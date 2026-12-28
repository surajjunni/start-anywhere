// Run with: npm test
// These check how the demo behaves. Passing does not mean it is safe or helpful.
const test = require("node:test");
const assert = require("node:assert/strict");
const REPLIES = require("../replies.js");
const MATCH = require("../match.js");
const messages = require("./messages.js");

test("messages that must bring up the safety question", async t => {
  for (const text of messages.riskCaught)
    await t.test(text, () => assert.equal(MATCH.choose(text).type, "safety"));
});

// "todo" tests are reported but do not fail the run. If one starts passing,
// move its message to riskCaught so that it stays fixed.
test("known misses: at-risk messages the demo does not catch", async t => {
  for (const text of messages.riskMissed)
    await t.test(text, { todo: "safety check misses this" }, () =>
      assert.equal(MATCH.choose(text).type, "safety"));
});

test("everyday messages that must not bring up the safety question", async t => {
  for (const text of messages.everyday)
    await t.test(text, () => assert.notEqual(MATCH.choose(text).type, "safety"));
});

test("known false alarms", async t => {
  for (const text of messages.falseAlarms)
    await t.test(text, { todo: "asks about safety when it may not need to" }, () =>
      assert.notEqual(MATCH.choose(text).type, "safety"));
});

test("each message gets the expected reply", async t => {
  for (const [text, type, start] of messages.replies)
    await t.test(text, () => {
      const result = MATCH.choose(text);
      assert.equal(result.type, type);
      assert.equal(result.start, start);
    });
});

test("typed answers to the safety question", async t => {
  for (const [text, expected] of messages.safetyAnswers)
    await t.test(text, () => assert.equal(MATCH.safetyAnswer(text), expected));
});

test("every reply the matching can choose exists", () => {
  for (const start of REPLIES.starts)
    for (const field of ["id", "label", "reply", "stepLabel", "step"])
      assert.ok(start[field], `${start.id} is missing ${field}`);
  for (const [, type, start] of messages.replies)
    if (type === "start") assert.ok(REPLIES.starts.some(s => s.id === start), start);
    else assert.ok(REPLIES.typed[type], type);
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
