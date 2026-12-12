# DayPilot · Nine-run comparison

**9 of 9 completed on 12 December 2026.** All three settings extracted the same five actions each time. Light produced the fastest single response (6.55 s), Ultra had the lowest median (8.07 s), and High had the narrowest observed range (1.05 s).

![Median time by setting and elapsed seconds for each of nine runs](astra-timing.png)

## Results

| Effort | Run numbers | Seconds in run order | Median | Mean | Exact matches | Precision / recall / F1 |
| --- | --- | --- | ---: | ---: | ---: | --- |
| Light | 1, 4, 9 | 12.84, 13.41, 6.55 | 12.84 s | 10.93 s | 15/15 | 100% / 100% / 100% |
| High | 2, 5, 8 | 10.13, 9.13, 9.08 | 9.13 s | 9.45 s | 15/15 | 100% / 100% / 100% |
| Ultra | 3, 6, 7 | 6.85, 8.07, 12.60 | 8.07 s | 9.17 s | 15/15 | 100% / 100% / 100% |

The participant reported GPT-6.3 Astra and wall-clock times for all nine runs. The screenshot established the Light selection at one point. Session isolation, backend identity, and the remaining per-run selections were not independently verified. Tokens, cost and manual correction counts are unknown. Chat formatting escapes were removed before parsing. Matching ignores array order and consumes each exact thread, action and deadline once. All nine arrays parsed with zero misses and zero extras. The 45 matches repeat five labels on one fictional inbox.

## Order and interpretation

| Round | Planned | Reported |
| --- | --- | --- |
| 1 | Light → High → Ultra | Light → High → Ultra |
| 2 | High → Ultra → Light | Light → High → Ultra |
| 3 | Ultra → Light → High | Ultra → High → Light |

The participant corrected a repeated run number to run 4. We kept the reported settings at positions 4, 5, 6, 8 and 9 even though they differ from the plan. High always ran second. The last response was fastest in every round, including round 3 when Light and Ultra switched places. The fastest setting therefore changed with order. Three observations per setting cannot isolate an effort effect from ordering, network delays or service variability.

**Decision for DayPilot.** Start with Light for explicit requests like these because all settings recovered the same actions. Keep deterministic deadline and coverage checks. For ambiguous ownership or conflicting updates, try High and verify the evidence before accepting an action. Test Ultra on harder unseen cases before adopting it routinely. These escalation choices remain hypotheses. This experiment establishes neither a cost saving nor a speed advantage. For a follow-up, rotate order as planned and include unseen inboxes with disputed deadlines.

## Reproduction and privacy

[Sanitized measurements](astra-results.json) contain elapsed milliseconds and scores. Run `python3 evidence/plot-astra.py` with Matplotlib to recompute summaries and redraw the chart. Raw replies remain outside Git. Public readers can verify the aggregates and rerun the experiment. Independent rescoring of the original replies requires the private logs.

The [scorer](../tests/compare-effort.js) still enforces the original order by default. To replay the observed order on the original nine private records, use `node tests/compare-effort.js --replay-december < trials.json`. This explicit mode validates the reported sequence and lists deviations. It was added after data collection. The frozen [input](../tests/fixtures/ask.txt), [labels](../tests/fixtures/expected.json) and matching rule are unchanged.

## Original protocol for future replication

The participant's screenshot showed GPT-6.3 Astra with Light selected. The participant reported Light, Medium, High, Extra High and Ultra. These are interface labels. Backend model IDs, token budgets and historical settings remain unknown.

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
