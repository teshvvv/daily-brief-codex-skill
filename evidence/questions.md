# Three questions about Monday morning

[Open DayPilot](https://teshvvv.github.io/daily-brief-codex-skill/) and reset the demo. The clock is fixed at 09:00 IST on 14 December 2026. Scroll to **Ask about this day**. All records are [fictional](../sample.js).

## Model output · Codex examples

I used the regular-day records and [planner rules](../planner.js) to answer the three questions below during DP-013. These are illustrative answers written with access to the fixtures and expected results. No inbox or calendar was connected.

| Question | Codex answer | Evidence |
| --- | --- | --- |
| What should I do first? | Send Mira the revised proofs before the 10:00 design review. The venue confirmation can wait until after the review. | Gmail thread `proof` has priority 1 and a 10:00 deadline. Outlook thread `venue` is due at 12:30. |
| What’s my next meeting? | Design review runs from 10:00 to 11:00. You have one meeting on two calendars. | Outlook and Google Calendar share the `review` occurrence. The Google start of 04:30 UTC converts to 10:00 IST. |
| When can I fit the top task? | Try 09:00–09:30 for the proofs. That leaves 30 minutes before the review. | The Gmail task needs 30 minutes. The first occupied interval on the combined calendar starts at 10:00. |

## Deterministic simulation · browser results

The [interface](../ui.js) maps three fixed questions to the current plan. It uses no model or free-text parser. The browser test checks these facts, including source names where shown.

| Scenario | Expected result | Passed |
| --- | --- | --- |
| Regular day | Proofs due at 10:00 from Gmail, one design review with both sources, suggested 09:00–09:30 | 3/3 |
| Check off proofs | Venue confirmation from Outlook due at 12:30 | 1/1 |
| Overlapping meetings | Next meeting carries an overlap warning | 1/1 |
| Google Calendar offline | Partial coverage pauses suggestions | 1/1 |
| Morning updates | No gap before 09:15 | 1/1 |

All seven cases passed at each of four widths (320, 390, 768 and 1280 pixels). These are seven distinct checks repeated across layouts. The tests match selected text, not semantic quality. They measure neither general language understanding nor the accuracy of the model examples.

## Reproduce

From the repository root with Node 22, Python 3.11+ and Playwright 1.56.0, install Chromium once with `python -m playwright install chromium`. The browser test runs offline and refreshes local screenshot files.

```sh
node build.js
cmp dist/DayPilot.html release/DayPilot.html
python tests/browser.py
node tests/commitments.test.js
```

The separate [extraction benchmark](commitments.md) matched five of five labelled actions across ten fictional messages. Precision was 5/5 predictions and recall was 5/5 labels. There were zero extras and zero misses. The cases were visible during development. No held-out sample, timing comparison or model score is claimed.
