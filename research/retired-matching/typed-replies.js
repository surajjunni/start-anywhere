// DO NOT USE. Retired research code: it missed 30 of 40 fresh at-risk messages.
// See the README in this folder.
// Replies the demo gave to typed messages, and its typed safety question.
module.exports = {
  typed: {
    notOkay: "I’m sorry it’s like that today.\nYou can say more, or just be here for a bit.",
    ugh: "Yeah. One of those days.",
    good: "That’s good to hear.\nYou can stay with that for a moment.",
    loss: "I’m so sorry.\nYou don’t have to say anything more, but you can.",
    otherShort: "I’m glad you said it.\nYou can add more, or leave it there.",
    otherLong: "Thanks for putting that into words.\nYou can add more, or leave it there."
  },

  safety: {
    intro: "I want to check on your safety before anything else.",
    question: "Are you thinking about hurting yourself or ending your life right now?",
    answeredNo: "Thanks for telling me. I asked because of the words you used.\nIf that changes, “Talk to a person” is always at the top.",
    supportAfterYes: "Thank you for saying so. This demo can’t keep you safe, but people can. If you might act on these thoughts, call 000. If someone you trust is nearby, ask them to stay with you.",
    supportAfterUnsure: "Not being sure is reason enough to call. You don’t need to know what to say. If you feel in danger, call 000."
  },
};
