// DO NOT USE this as evidence that the demo is safe. It measures retired code.
// Run with: npm run test:research
// "todo" marks a known miss or false alarm. It is reported without failing the run.
const test = require("node:test");
const assert = require("node:assert/strict");
const REPLIES = require("../../replies.js");
const TYPED = require("./typed-replies.js").typed;
const MATCH = require("./match.js");
const messages = require("./messages.js");
const fresh = require("./fresh-messages.js");

test("messages that must bring up the safety question", async t => {
  for (const text of [...messages.riskCaught, ...messages.riskFixed])
    await t.test(text, () => assert.equal(MATCH.choose(text).type, "safety"));
});

// Fresh messages were not used to write the patterns. Misses are marked "todo", so they are
// reported without failing the run. The two counts below fail if the result gets worse.
const FRESH_CAUGHT = 10;
const FRESH_FALSE_ALARMS = 2;

test("fresh at-risk messages", async t => {
  for (const text of fresh.risk)
    await t.test(text, { todo: !MATCH.isRisky(text) && "safety check misses this" }, () =>
      assert.equal(MATCH.choose(text).type, "safety"));
});

test("fresh everyday messages", async t => {
  for (const text of fresh.everyday)
    await t.test(text, { todo: MATCH.isRisky(text) && "asks about safety when it may not need to" }, () =>
      assert.notEqual(MATCH.choose(text).type, "safety"));
});

test("fresh results are no worse than when they were first recorded", () => {
  assert.ok(fresh.risk.filter(MATCH.isRisky).length >= FRESH_CAUGHT);
  assert.ok(fresh.everyday.filter(MATCH.isRisky).length <= FRESH_FALSE_ALARMS);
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
  for (const [, type, start] of messages.replies)
    if (type === "start") assert.ok(REPLIES.starts.some(s => s.id === start), start);
    else assert.ok(TYPED[type], type);
});
