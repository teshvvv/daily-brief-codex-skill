# DayPilot · Nine-run comparison

**Status: 0 of 9 completed.** The participant's screenshot showed GPT-6.3 Astra with Light selected. The participant reported Light, Medium, High, Extra High and Ultra. These are interface labels. Backend model IDs, token budgets and historical settings remain unknown.

Use positions 1, 3 and 5 to sample the two ends and the midpoint. This prospective protocol replaces the unexecuted six-run plan for this client. Each setting appears once per round and once in each position within a round.

| Round | First | Second | Third |
| --- | --- | --- | --- |
| 1 | 1 Light | 2 High | 3 Ultra |
| 2 | 4 High | 5 Ultra | 6 Light |
| 3 | 7 Ultra | 8 Light | 9 High |

1. Open a fresh chat for each run outside the project. Keep tools, memory and repository context off where possible. Record any deviations. Confirm the display still says GPT-6.3 Astra after moving the slider. Stop if the model changes.
2. Paste only [the full prompt and fictional inbox](../tests/fixtures/ask.txt). Never attach the answer key. Time from Send to completion with the same stopwatch method each time. No retries or follow-up edits.
3. Keep each original reply, even malformed output. Record run number, setting, elapsed time and any visible token count. Use null for missing values. Keep private screenshots and raw logs outside Git. Do not count a missing run as a completed observation.
4. For local scoring, save a private JSON array of nine objects following the example below. Run `node tests/compare-effort.js < /path/to/trials.json` from the repository root.

```json
{"model":"GPT-6.3 Astra","effort":"Light","response":"[]","ms":null,"tokens":null,"corrections":null}
```

Replace the example response with the original answer encoded as a string. The scorer reports exact thread, action and deadline matches, misses, extras, malformed outputs and medians. Review errors before comparing speed. Each setting sees the same five labels three times. Fifteen expected matches per setting represent repeated observations of a single fixture. A tie on this task cannot establish equivalence across other inboxes or a best effort for all development stages.
