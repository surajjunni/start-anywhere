# Test report

**Result on 28 December 2026: all 553 tap checks passed.** They show that the demo's buttons and replies work as written. They do not show that it is safe, helpful or clinically appropriate.

The test was written with Claude, which also wrote the code. No one has independently repeated it yet.

## Run it yourself

You need [Node.js](https://nodejs.org) 20 or later and Google Chrome. From the repo folder:

```bash
npm run test:taps
```

It opens the real `index.html` in Chrome from disk, as if you had double-clicked it, and taps through it. The network is switched off for the test. If Chrome is somewhere unusual, set `CHROME_PATH`.

This run used Node.js 25.8.0 and Chrome 159 on macOS 27.2.1. No other setup has been tried.

## Tap test results

| What was checked | Passed |
| --- | --- |
| `replies.js` loads, and all ten starts appear in order | 1 of 1 |
| Each of the 10 starts gives its own reply, and each of its 5 choices leads to the right place | 50 of 50 |
| "Go back" returns the way you came on each of those routes | 50 of 50 |
| Follow-up replies are the right ones | 4 of 4 |
| The four calming activities appear in turn | 4 of 4 |
| The support page lists every contact in order | 1 of 1 |
| After every tap, the support contacts are on screen or one tap away | 221 of 221 |
| After every tap, there is no broken text and nowhere to type | 221 of 221 |
| Crisis numbers still appear if `replies.js` is missing | 1 of 1 |

The last check failed when it was first written: without `replies.js`, the starts disappeared and "Talk to a person" did nothing. The page now shows crisis numbers in that case.

## Other tests

`npm test` ran 166 tests: 127 passed, none failed, and 39 are marked as known problems. Almost all of them cover the typed-message matching in `match.js`, which the demo no longer uses. The 39 known problems are its missed at-risk messages and false alarms.

## Not covered

- Whether any wording is safe or helpful. No clinician has reviewed it, and no one from the intended group has tested it.
- Whether the support numbers still work. The test only checks that they are shown.
- Screen readers, keyboard-only use and colour contrast.
- Phones, and browsers other than Chrome.
- Playing the sound, changing the sky colour, the feedback form and the "See all the wording" page.
