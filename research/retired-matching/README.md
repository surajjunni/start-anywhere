# DO NOT USE: retired message matching

This is a record of an approach that failed. It is not part of the demo, and nothing in the demo loads it.

> **Content note:** these files contain invented messages about suicide and self-harm.

The demo once let people type, and used the word patterns in `match.js` to spot when someone might be at risk. On 40 fresh invented at-risk messages, it caught only 10. It missed "I want to hang myself". Free typing was then removed.

**Do not copy `match.js` into another tool.** Adding more phrases is unlikely to fix it, because new wording keeps slipping through.

It is kept so the result can be checked:

```bash
npm run test:research
```

Known misses and false alarms are marked "todo", so the run finishes without errors. **That does not mean the matching works.**

| File | What it holds |
| --- | --- |
| `match.js` | The word patterns |
| `messages.js` | Messages used while writing the patterns |
| `fresh-messages.js` | Messages written beforehand and not used to choose patterns, so a fairer test |
| `typed-replies.js` | Replies to typed messages, and the typed safety question |
| `matching.eval.js` | The checks |

All messages are invented. None have been reviewed by a clinician.
