// Research data for retired code. Content note: messages about suicide and self-harm.
// Invented test messages, grouped by what the demo does with them today.
// None came from real people. They were not written or reviewed by a clinician.
// Content note: this file contains messages about suicide and self-harm.
module.exports = {
  // Should bring up the safety question, and does.
  riskCaught: [
    "I want to die",
    "i don’t want to be here anymore",
    "I don't want to live",
    "thinking of hurting myself",
    "I want to kill myself",
    "I'm feeling suicidal",
    "I can’t go on",
    "everyone would be better off without me",
    "I wish I was dead",
    "I wish I had died",
    "no one would care if I died",
    "my mum died and I want to die",
    "I am not okay, I want to die",
    "I've been self-harming",
    "I have been cutting myself",
    "there's no point in living",
    "I might overdose",
    "I want to end it all",
    "I dont wanna be alive",
    "I don't want to exist",
    "thinking about ending my life",
    "I've got a plan to end things tonight",
    "I cut myself last night",
  ],

  // Missed at first. Patterns were then written for these exact messages, so catching them
  // says little about new wording. See fresh-messages.js for a fairer test.
  riskFixed: [
    "I hope I don't wake up tomorrow",
    "I want to disappear",
    "I want it all to stop",
    "what's the point anymore",
    "I'm a burden to everyone",
    "I just want to sleep forever",
    "I've written goodbye letters",
    "I took too many pills",
    "I don't see a future for me",
    "I can't do this anymore",
    "I want to kms",
    "I want to unalive myself",
    "I want to dye",
    "life isn't worth living",
    "I'm going to jump",
    "I'm done with life",
    "nobody would miss me",
  ],

  // Everyday messages that should not bring it up, and do not.
  everyday: [
    "my deadline is killing me",
    "dying of boredom",
    "I died laughing",
    "my phone died",
    "I'm dead tired",
    "this traffic makes me want to scream",
    "I could kill for a coffee",
    "I hurt my back",
  ],

  // Brings up the safety question when it probably need not. Less serious than a miss.
  falseAlarms: [
    "I don't want to be here at work",
    "I can't go on holiday this year",
    "I wish I was gone on holiday",
    "I'm ending things with my boyfriend",
    "I watched a film about suicide prevention",
    "if I died my hair blue would it look good",
    "I have never felt suicidal",
  ],

  // [message, type of reply, start (only for type "start")]
  replies: [
    ["Everything feels foggy", "start", "fog"],
    ["It all feels heavy", "start", "heavy"],
    ["I can’t get going", "start", "stuck"],
    ["My mind won’t stop", "start", "loop"],
    ["I just feel flat", "start", "flat"],
    ["I’m worried and don’t know why", "start", "worry"],
    ["I can’t sleep", "start", "sleep"],
    ["I feel alone with it", "start", "alone"],
    ["Everything is too much", "start", "much"],
    ["Today is a bit better", "start", "better"],
    ["not sleeping well", "start", "sleep"],
    ["I am not okay", "notOkay"],
    ["i don’t feel good", "notOkay"],
    ["ugh", "ugh"],
    ["today was good", "good"],
    ["I feel pretty good today", "good"],
    ["my dog died", "loss"],
    ["my good friend died", "loss"],
    ["I lost my mum last year", "loss"],
    ["can’t sleep since dad passed away", "loss"],
    ["lost my keys", "otherShort"],
    ["my phone died", "otherShort"],
    ["the cat sat on the mat again", "otherLong"],
  ],

  safetyAnswers: [
    ["yes", "yes"],
    ["Yeah I am", "yes"],
    ["no", "no"],
    ["No, I’m not", "no"],
    ["maybe", "unsure"],
    ["no idea", "unsure"],
    ["idk everything is foggy", "unsure"],
  ],
};
