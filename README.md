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
- `match.js` matched typed messages to replies. **The demo no longer uses it.** It is kept as a research record.
- `index.html` holds the page itself, including the standing safety message, headings and calming activities.
- If `replies.js` does not load, the page shows crisis numbers instead of the starts.
- Every reply is pre-written, so each one can be reviewed. There is no live AI.
- It is tap-only. Free typing was removed because the demo could not reliably recognise when someone was at risk.
- The page does not save or send what you choose. It loads its font from Google Fonts, so Google may log that request.
- "See all the wording" lists the main replies for reviewers.

## Known limits

- **It cannot tell when someone is at risk.** It shows a standing message pointing to support contacts instead.
- **Its earlier typed safety check failed.** On 40 fresh invented at-risk messages, it caught only 10. It missed "I want to hang myself" and answered "the world would be better without me" with "A bit better. Good to hear." Do not build a real tool on this method.
- It does not contact anyone on a person's behalf.
- Support numbers are Australian and were checked in December 2026. Check them again before reuse.
- It has not been tested for accessibility, including with screen readers.
- It is not suitable for people experiencing psychosis, OCD, an eating disorder, acute trauma or a crisis. These need specialist design input.

## Tests

You need [Node.js](https://nodejs.org) 20 or later. The tap test also needs Google Chrome. The latest results, and what they do not cover, are in [TEST-REPORT.md](TEST-REPORT.md).

To tap through the real page:

```bash
npm run test:taps
```

To check the reply files and the retired message matching:

```bash
npm test
```

The messages used to test the retired matching are in `tests/messages.js` and `tests/fresh-messages.js`. The patterns were extended to catch every at-risk message in the first file, so the second, written beforehand and not used to choose patterns, is the fairer test. Both include messages about suicide and self-harm. All are invented, and none have been reviewed by a clinician.

Known safety misses and false alarms are marked "todo", so they are reported without failing the run. **A passing run shows that the demo behaves as expected, not that it is safe or helpful.**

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
