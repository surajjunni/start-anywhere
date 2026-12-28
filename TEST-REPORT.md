# Test report

**Result on 28 December 2026: all 1,251 tap checks passed.** They show that the demo's buttons and replies work as written. They do not show that it is safe, helpful or clinically appropriate.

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
| After every tap, the support contacts are on the page, or one tap away | 228 of 228 |
| After every tap, there is no broken text and nowhere to type | 228 of 228 |
| After every tap, text contrast is at least 4.5 to 1 | 228 of 228 |
| After every tap, keyboard focus is on something visible | 228 of 228 |
| After every tap, every button and link has a name | 228 of 228 |
| Crisis numbers still appear if `replies.js` is missing | 1 of 1 |

These tests found two problems, now fixed. Without `replies.js`, "Talk to a person" did nothing. Going back to the first screen lost the keyboard's place, on 54 screens.

## Checked by eye and by hand

- **Keyboard:** Tab and Return worked from the first screen to a reply and then the quiet screen, with a visible outline.
- **400% zoom (a 320 by 256 pixel window):** everything can be reached by scrolling down, with no sideways scrolling. "Talk to a person" can scroll out of view, so it may take a scroll as well as a tap.
- **Network:** the page requested only its own `replies.js`.

The keyboard outline at the top of the page, a clipped button and pale text on the quiet screen were fixed as a result.

## Other tests

`npm test` ran 6 checks on the demo's files, and all passed. They check that it is tap-only, loads nothing from other sites, saves nothing in the browser and has complete replies and support contacts.

The retired message matching is measured separately. See [its README](research/retired-matching/README.md).

## Not covered

- Whether any wording is safe or helpful. No clinician has reviewed it, and no one from the intended group has tested it.
- Whether the support numbers still work. The test only checks that they are shown.
- Screen readers.
- Contrast of the title, which sits directly on the picture, and of button outlines.
- Every route by keyboard alone. Only one was tried by hand.
- Phones, and browsers other than Chrome.
- Playing the sound, changing the sky colour and copying feedback.
