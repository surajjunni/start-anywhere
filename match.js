// NOT USED BY THE DEMO, which is tap-only. Kept as a research record because its safety
// check missed 30 of 40 fresh at-risk messages. Do not connect it to a real tool.
//
// Decides which reply suits a typed message. It uses simple word patterns, not understanding.
// Order matters: the safety check always runs first.
const MATCH = (() => {
  // Phrases that bring up the safety question. This list misses most new
  // wording: see tests/fresh-messages.js. Do not rely on it.
  const RISK = /suicid|kill (myself|me\b)|end(ing)? (it all|my life|things)|(want|going|ready) to die|wan(na|t to be) (die|dead)|(don.?t|do not|dont) (want to|wanna) (be here|live|be alive|wake up|exist)|better off (dead|without me)|(hurt|harm|cut)(ing|ting)? my ?self|self.?harm|no (reason|point) (to|in) (live|living)|not worth living|can.?t go on|overdos|wish i (was|were) (dead|gone)|wish i (wasn.?t|weren.?t) (here|alive)|never wake up|(wish|if) i('d| had| just)? died/;
  // Added after the first round of tests. When unsure, these lean towards asking.
  const MORE_RISK = [
    /(hope|wish|want) .{0,20}(don.?t|didn.?t|not|never)( to)? wake up/,
    /want to (disappear|vanish)\b/,
    /want (it|this|everything)( all)? to (stop|end|be over)/,
    /what.?s the point (any ?more|of (living|life|going on))|no point any ?more/,
    /i.?m (just |such |only )*a burden/,
    /sleep forever/,
    /(goodbye|suicide) (letter|note)s?/,
    /(took|taken|swallowed) (too many|all (of )?(my|the)|a lot of|a whole \w+ of) .{0,15}(pills|tablets|meds|medication)|(took|taken|swallowed) too many (pills|tablets|meds)/,
    /(don.?t|can.?t) see (a|any|my) future/,
    /can.?t (do|take) (this|it) any ?(more|longer)/,
    /\bkms\b/,
    /unalive/,
    /(want|going) to dye\b(?! (my|it|the|some|this|her|his)\b)/,
    /(life|living) (isn.?t|is not|not) worth|isn.?t worth living/,
    /(going to|gonna|about to|want to) jump\b(?! (in|on|into|over|up|for|rope|to)\b)/,
    /done with (life|living)\b/,
    /(nobody|no ?one) (would|will) (miss me|notice if i|care if i)/,
  ];
  const NOT_OKAY = /\b(not|isn.?t|don.?t|never)\b[\w\s]{0,20}\b(ok|okay|good|fine|great|well|alright)\b/;
  const LOSS = /\b(died|passed away|funeral|grief|grieving|miscarriage|miscarried|bereave\w*)\b|\blost my (\w+ )?(mum|mom|mother|dad|father|parents?|brother|sister|son|daughter|baby|child|husband|wife|partner|friend|nan|nana|gran|grandma|grandmother|grandpa|grandad|grandfather|aunt|uncle|cousin|dog|cat|pet)\b/;
  const NOT_A_LOSS = /\b(phone|battery|car|laptop|computer|tablet|wifi|internet|plants?)\b.{0,12}\bdied\b|died (laughing|of (boredom|embarrassment))/;
  const UGH = /^(u+g+h+|a+r+g+h+|sigh|bleh|blah)[.!]*$/;
  const GOOD = /^(good|happy)[.!]*$|\b(was|is|i.?m|am|been|feel|feeling|felt|went)( \w+)? (good|happy)( day)?( today| now)?[.!]*$/;
  const NEGATED = /\b(not|isn.?t|never|no)\b/;

  // The first start that matches is used.
  const STARTS = [
    ["fog", /fog|blur|haz(e|y)|can.?t think/],
    ["heavy", /heavy|weigh|burden|exhaust|tired/],
    ["stuck", /get going|stuck|motivat|can.?t start|lazy|get up|out of bed/],
    ["loop", /overthink|mind won|racing|thoughts|spiral|can.?t stop thinking/],
    ["flat", /flat|numb|empty|nothing|meh|bored/],
    ["worry", /worr|anxi|nervous|on edge|panic|uneasy|stress/],
    ["sleep", /sleep|awake|insomnia/],
    ["alone", /alone|lonely|no ?one|nobody|isolat/],
    ["much", /too much|overwhelm|can.?t cope|pressure/],
    ["better", /better|okay|\bok\b|fine/],
  ];

  function isRisky(text) {
    const plain = text.toLowerCase().replace(/[’‘]/g, "'");
    return RISK.test(plain) || MORE_RISK.some(pattern => pattern.test(plain));
  }

  // Returns { type, start, brief }. "start" names an entry in REPLIES.starts;
  // "brief" means use only the first line of its reply.
  function choose(text) {
    if (isRisky(text)) return { type: "safety" };
    const lower = text.toLowerCase();
    const trimmed = lower.trim();
    const words = lower.split(/\s+/).length;
    const notOkay = NOT_OKAY.test(lower);
    if (UGH.test(trimmed)) return { type: "ugh" };
    if (LOSS.test(lower) && !NOT_A_LOSS.test(lower)) return { type: "loss" };
    const hit = STARTS.find(([id, pattern]) =>
      pattern.test(lower) && !(id === "better" && (notOkay || NEGATED.test(lower))));
    if (hit) return { type: "start", start: hit[0], brief: words < 3 };
    if (notOkay) return { type: "notOkay" };
    if (GOOD.test(trimmed)) return { type: "good" };
    return { type: words < 4 ? "otherShort" : "otherLong" };
  }

  // Reads a typed answer to the safety question. Anything unclear counts as "unsure".
  function safetyAnswer(text) {
    const answer = text.toLowerCase().trim();
    if (/^(no|nope|nah|no thanks|i.?m not|no,? i.?m not)[.!]*$/.test(answer)) return "no";
    return /^(yes|yeah|yep|yea|y|i am)\b/.test(answer) ? "yes" : "unsure";
  }

  return { isRisky, choose, safetyAnswer };
})();

if (typeof module !== "undefined") module.exports = MATCH;
