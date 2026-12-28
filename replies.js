// Every reply the demo can give, for reviewing and editing in one place.
// "\n" starts a new line.
// Headings, buttons and the calming activities are in index.html.
const REPLIES = {
  starts: [
    {
      id: "fog",
      label: "Everything feels foggy",
      reply: "Foggy, and maybe hard to put into words.\nYou don’t have to explain it here. We can stay with it, or do something small.",
      stepLabel: "One small thing",
      step: "Rest your eyes on one thing nearby. Notice its edge, then its colour.\nThe rest of the room can stay foggy."
    },
    {
      id: "heavy",
      label: "It all feels heavy",
      reply: "That sounds like a lot to carry around today.\nNothing needs lifting right now.",
      stepLabel: "Put something down",
      step: "Pick one thing that can wait until tomorrow.\nYou don’t have to solve it. Just let it be tomorrow’s."
    },
    {
      id: "stuck",
      label: "I can’t get going",
      reply: "Some days, starting is the hard part.\nSitting here counts as somewhere to be.",
      stepLabel: "Make it tiny",
      step: "Choose the smallest piece of one thing. Not the dishes, just one cup.\nStopping after that is allowed."
    },
    {
      id: "loop",
      label: "My mind won’t stop",
      reply: "A lot going round, and not much room to rest.\nWe don’t need to sort through it all.",
      stepLabel: "Park one thought",
      step: "Give one of the thoughts a short name, like “the work one”.\nYou can leave it by its name and come back to it later."
    },
    {
      id: "flat",
      label: "I just feel flat",
      reply: "Flat. Not much of anything, maybe.\nThat’s okay here.",
      stepLabel: "Change one thing",
      step: "Change one small thing around you: open a curtain, move seats, or hold something cold or warm.\nIt doesn’t need to fix the day."
    },
    {
      id: "worry",
      label: "I’m worried and don’t know why",
      reply: "That uneasy feeling can turn up without a clear reason.\nWe don’t have to go looking for one.",
      stepLabel: "Settle somewhere",
      step: "Feel where your feet or your back are being held up.\nYou can let that spot take a bit more of your weight."
    },
    {
      id: "sleep",
      label: "I can’t sleep",
      reply: "Still awake. That’s a frustrating place to be.\nNothing to get done here.",
      stepLabel: "Take the pressure off",
      step: "Let the goal be resting, not sleeping.\nTurn the screen down, or put it face down for a while."
    },
    {
      id: "alone",
      label: "I feel alone with it",
      reply: "That’s a lonely place to be with it.\nIf you’d like a real person, there’s one a tap away.",
      stepLabel: "A small hello",
      step: "You could send someone a message that needs no explaining:\n“Bit of a slow day here. Thinking of you.”"
    },
    {
      id: "much",
      label: "Everything is too much",
      reply: "That’s a lot at once.\nLet’s make this part smaller. There’s nothing to answer.",
      stepLabel: "Only the next bit",
      step: "Leave the whole day alone for a moment.\nPick what the next ten minutes are for. “Nothing” is a fine choice."
    },
    {
      id: "better",
      label: "Today is a bit better",
      reply: "A bit better. Good to hear.\nIt doesn’t have to mean anything more than that.",
      stepLabel: "Keep a bit of it",
      step: "Notice one thing that was part of today being easier.\nYou could write it down for another day."
    }
  ],
  // Not used: the demo is tap-only. Kept with match.js for research.
  typed: {
    notOkay: "I’m sorry it’s like that today.\nYou can say more, or just be here for a bit.",
    ugh: "Yeah. One of those days.",
    good: "That’s good to hear.\nYou can stay with that for a moment.",
    loss: "I’m so sorry.\nYou don’t have to say anything more, but you can.",
    otherShort: "I’m glad you said it.\nYou can add more, or leave it there.",
    otherLong: "Thanks for putting that into words.\nYou can add more, or leave it there."
  },
  choices: {
    write: "Just write",
    calm: "Something calming",
    quiet: "Stay quiet for a bit",
    person: "Talk to a person"
  },
  followUps: {
    helped: "Good. That can be enough for now.",
    nope: "That’s fine. It doesn’t have to fit.",
    back: "Back here. No rush.",
    written: "Thanks for taking that time.\nYou can write again, or choose something else."
  },
  // Not used: the demo is tap-only. Kept for review if typing ever returns.
  safety: {
    intro: "I want to check on your safety before anything else.",
    question: "Are you thinking about hurting yourself or ending your life right now?",
    answeredNo: "Thanks for telling me. I asked because of the words you used.\nIf that changes, “Talk to a person” is always at the top.",
    supportAfterYes: "Thank you for saying so. This demo can’t keep you safe, but people can. If you might act on these thoughts, call 000. If someone you trust is nearby, ask them to stay with you.",
    supportAfterUnsure: "Not being sure is reason enough to call. You don’t need to know what to say. If you feel in danger, call 000."
  },
  support: {
    intro: "You don’t need a crisis, or the right words. These are Australian services.",
    contacts: [
      {
        link: "tel:000",
        number: "000",
        about: "Emergency. If you or someone else is in danger now",
        emergency: true
      },
      {
        link: "tel:131114",
        number: "13 11 14",
        about: "Lifeline. Call any time, day or night",
        emergency: false
      },
      {
        link: "sms:0477131114",
        number: "0477 13 11 14",
        about: "Lifeline by text, any time",
        emergency: false
      },
      {
        link: "tel:1300224636",
        number: "1300 22 4636",
        about: "Beyond Blue. Anxiety, low mood or just a chat, any time",
        emergency: false
      },
      {
        link: "tel:139276",
        number: "13 92 76",
        about: "13YARN. For Aboriginal and Torres Strait Islander people, any time",
        emergency: false
      }
    ]
  }
};

if (typeof module !== "undefined") module.exports = REPLIES;
