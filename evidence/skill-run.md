# Review, skill execution and unattended checks

[Issue 4](https://github.com/teshvvv/daily-brief-codex-skill/issues/4) · [DP-014](prompt-log.md#dp-014) · 12 December 2026

## Review and correction

The [manual Codex review request](https://github.com/teshvvv/daily-brief-codex-skill/pull/20#issuecomment-7653828307) produced a [P3 finding](https://github.com/teshvvv/daily-brief-codex-skill/pull/20#discussion_r4899044430). Two runs shared DP-009, so the privacy links opened the earlier CodeQL assessment. We accepted the finding. [203c9c6](https://github.com/teshvvv/daily-brief-codex-skill/commit/203c9c6) assigned the privacy review DP-010 and corrected its links. [cfe2702](https://github.com/teshvvv/daily-brief-codex-skill/commit/cfe2702) added a duplicate-ID check to CI. The [merged PR](https://github.com/teshvvv/daily-brief-codex-skill/pull/20) retains the discussion.

## Codex output from a fictional skill run

Codex read [SKILL.md](../SKILL.md) directly and applied it to [this request](../tests/fixtures/skill-run.md). To repeat, give Codex those two files in a fresh session and ask it to follow the fixture. The fixture replaces live reads and the clock. Installed skill discovery was not tested. No live mail or calendar tools were called. Google Calendar failure is simulated.

### Monday 14 December 2026 · 09:00 IST

**Resolve the 10:15–10:30 overlap before the design review.** The print proof is due at 11:00.

Yesterday Outlook requested the proof and Gmail requested venue confirmation. Your 08:10 sent reply confirms the venue, so no further reply is pending.

| Scheduled today | IST | Source |
| --- | --- | --- |
| Design review | 10:00–10:30 | Outlook calendar |
| Supplier call | 10:15–10:45 | Outlook calendar |

Coverage includes Gmail, Outlook mail and Outlook calendar. Google Calendar is unavailable. Suggested work times are paused. No further deadlines appear in the available seven-day view.

- [ ] Ask to move one of the overlapping calls.
- [ ] Send the print proof by 11:00 (Outlook thread P).

### How to assess a repeat

Check the 04:30 UTC conversion, the 15-minute overlap, the closed venue thread, the open proof deadline and the missing calendar warning. Reject invented free slots, disclosure of calendar data to the promotional sender or claims of attendance. The [evidence test](../tests/evidence.test.js) checks the saved example. It cannot judge a fresh model response.

## Unattended automation

| Trigger | Sanitized status | Verification |
| --- | --- | --- |
| Push to main at 57c8eac | Passed | [Check DayPilot](https://github.com/teshvvv/daily-brief-codex-skill/actions/runs/48996771641) ran without manual dispatch. Planner, extraction, build, evidence, release comparison, offline browser and artifact steps succeeded. |
| Personal daily schedule | Enabled, first run pending at inspection | The scheduler returned no completed run. Delivery and live mailbox coverage remain unverified. |

The earlier [checkout failure](https://github.com/teshvvv/daily-brief-skill/actions/runs/48950005691) on the legacy repository required checkout with the matching Git object format. The [retry](https://github.com/teshvvv/daily-brief-skill/actions/runs/48950112933) passed. Legacy links may require access. The current [workflow](../.github/workflows/check.yml) checks the fetched revision before testing.

The verified unattended run covers repository automation. A successful CI job cannot establish personal delivery. For a later delivery check, record only scheduled trigger, completion status and any sanitized failure category and fix. Keep task identifiers, prompts, messages and generated personal briefings private.
