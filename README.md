# Start anywhere

A clickable demo of a supportive conversation that responds first and asks less. It is designed for adults with low mood or everyday anxiety who are not in crisis.

> **This is an unreviewed prototype, not a support service, therapy or a medical device.** It has had no clinical review and no testing with users. Please don't give it to anyone who needs support now.
>
> **If you need help in Australia:** call 000 in an emergency, or Lifeline on 13 11 14 at any time. Elsewhere, call your local emergency number or visit [findahelpline.com](https://findahelpline.com).

## The idea

Many tools ask people to explain how they feel before offering anything. On a hard day, explaining can feel like work. This demo:

- acknowledges what someone chose before offering choices
- lets them write on paper, try something calming, stay quiet or find a person to talk to
- keeps "Talk to a person" one tap away
- makes saying nothing a real option

## Try it

Download or clone the whole repo and open `index.html` in a browser. There is nothing to install or build.

## How it works

- Plain HTML, CSS and JavaScript, with no build step.
- `replies.js` holds the replies and support contacts, so they can be reviewed in one place.
- `index.html` holds the page itself, including the standing safety message, headings and calming activities.
- If `replies.js` does not load, the page shows crisis numbers instead of the starts.
- Every reply is pre-written, so each one can be reviewed. There is no live AI.
- It is tap-only. Free typing was removed because the demo could not reliably recognise when someone was at risk. That retired code is in [`research/retired-matching`](research/retired-matching) and must not be reused.
- The page does not save or send what you choose. It uses your device's own font and loads nothing from other sites. Links on the support page open other services only if you choose them.
- "See all the wording" lists the main replies for reviewers.

## Known limits

- **It cannot tell when someone is at risk.** It shows a standing message pointing to support contacts instead.
- **Its earlier typed safety check failed.** On 40 fresh invented at-risk messages, it caught only 10. It missed "I want to hang myself" and answered "the world would be better without me" with "A bit better. Good to hear." Do not build a real tool on this method.
- It does not contact anyone on a person's behalf.
- Support numbers are Australian and were checked in December 2026. Check them again before reuse.
- Basic accessibility checks have been done, but no one has tested it with a screen reader. See [TEST-REPORT.md](TEST-REPORT.md).
- Tapping reassuring replies again and again could itself become a reassurance habit. The demo does not notice or limit this.
- It is not suitable for people experiencing psychosis, OCD, an eating disorder, acute trauma or a crisis. These need specialist design input.

## Tests

You need [Node.js](https://nodejs.org) 20 or later. The tap test also needs Google Chrome. The latest results, and what they do not cover, are in [TEST-REPORT.md](TEST-REPORT.md).

To tap through the real page:

```bash
npm run test:taps
```

To check the demo's files, including that it is tap-only and loads nothing from other sites:

```bash
npm test
```

**Passing tests show that the demo behaves as expected, not that it is safe or helpful.**

The retired message matching has its own checks, kept apart so its known failures are not mistaken for the demo's results. See its [README](research/retired-matching/README.md), which has a content note.

## Research that shaped it

These sources informed the design. They do not show that this demo works. They were read as abstracts, not full papers.

- [Zhong 2024](https://pubmed.ncbi.nlm.nih.gov/38631422/): across 18 chatbot trials, small short-term benefits were not evident at three months.
- [Kelly 2026](https://pubmed.ncbi.nlm.nih.gov/43097719/): generative AI chatbots responded worst to suicide or self-harm disclosures that were ambiguous or moderate.
- [Morrin 2026](https://pubmed.ncbi.nlm.nih.gov/41796598/): AI systems may validate or amplify delusional beliefs.
- [Katz 2020](https://pubmed.ncbi.nlm.nih.gov/32805518/): reassurance seeking is related to symptom severity in OCD and depression.

## Next steps

1. Review by a mental health professional.
2. Supervised research with adults who have lived experience.

## How it was made

I directed the idea and design choices. The code and draft wording were written with Claude.
