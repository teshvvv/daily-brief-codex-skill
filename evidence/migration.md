# Migration audit · 12 December 2026

The SHA-1 copy retains 16 original commits, including the merge ancestry, three branch tips and v1.0.0. Object IDs changed. The [mapping](commit-map.csv) identifies equivalent revisions. The new [release](https://github.com/teshvvv/daily-brief-codex-skill/releases/tag/v1.0.0) contains the offline app and walkthrough.

## Review evidence

The original [framework PR](https://github.com/teshvvv/daily-brief-skill/pull/14) was merged before conversion. Its code is in main. The original [safety PR](https://github.com/teshvvv/daily-brief-skill/pull/15) corresponds to [PR 1](https://github.com/teshvvv/daily-brief-codex-skill/pull/1) and [issue 5](https://github.com/teshvvv/daily-brief-codex-skill/issues/5). Review conversations, authors and timestamps stay at source. The [Git experiment](checkout.md) reproduced a fetch failure. The same changes received a successful manually triggered Codex review on SHA-1. This supports the compatibility hypothesis without proving the internal cause. A bot receipt does not satisfy a required approving review.

GitHub timestamps below are UTC service events, not model runtimes. References are links only, without replaying commands.

| UTC | Repository | Event |
| --- | --- | --- |
| 2026-12-12T08:23:32Z | daily-brief-skill | [Review request](https://github.com/teshvvv/daily-brief-skill/pull/15#issuecomment-7648155826) |
| 2026-12-12T08:23:45Z | daily-brief-skill | [Review service response](https://github.com/teshvvv/daily-brief-skill/pull/15#issuecomment-7648159678) |
| 2026-12-12T08:23:56Z | daily-brief-skill | [Review service response](https://github.com/teshvvv/daily-brief-skill/pull/15#issuecomment-7648162904) |
| 2026-12-12T08:24:29Z | daily-brief-skill | [Review request](https://github.com/teshvvv/daily-brief-skill/pull/15#issuecomment-7648172299) |
| 2026-12-12T08:25:07Z | daily-brief-skill | [Review service response](https://github.com/teshvvv/daily-brief-skill/pull/15#issuecomment-7648182912) |
| 2026-12-12T09:17:54Z | daily-brief-skill | [Review request](https://github.com/teshvvv/daily-brief-skill/pull/15#issuecomment-7649014000) |
| 2026-12-12T09:18:28Z | daily-brief-skill | [Review service response](https://github.com/teshvvv/daily-brief-skill/pull/15#issuecomment-7649021257) |
| 2026-12-12T09:19:01Z | daily-brief-skill | [Review request](https://github.com/teshvvv/daily-brief-skill/pull/15#issuecomment-7649028214) |
| 2026-12-12T09:51:55Z | daily-brief-codex-skill | [Review request](https://github.com/teshvvv/daily-brief-codex-skill/pull/1#issuecomment-7649459895) |
| 2026-12-12T09:52:12Z | daily-brief-codex-skill | [Review service response](https://github.com/teshvvv/daily-brief-codex-skill/pull/1#issuecomment-7649463633) |
| 2026-12-12T09:53:18Z | daily-brief-codex-skill | [Review service response](https://github.com/teshvvv/daily-brief-codex-skill/pull/1#issuecomment-7649478315) |


## Issue crosswalk

The original issues had no comments, labels or assignees. Titles, bodies, status and milestone assignments were compared after creation. All five milestone names, descriptions, dates and states matched. Original creation times belong to the source records. Updates after migration do not sync back.

| Original | Current | Work at migration |
| --- | --- | --- |
| [#1](https://github.com/teshvvv/daily-brief-skill/issues/1) | [#2](https://github.com/teshvvv/daily-brief-codex-skill/issues/2) | [C1 C2 C3 C9] Establish the Codex evidence framework (closed) |
| [#2](https://github.com/teshvvv/daily-brief-skill/issues/2) | [#3](https://github.com/teshvvv/daily-brief-codex-skill/issues/3) | [C4] Compare selectable reasoning settings (open) |
| [#3](https://github.com/teshvvv/daily-brief-skill/issues/3) | [#4](https://github.com/teshvvv/daily-brief-codex-skill/issues/4) | [C5 C6 C7 C8] Collect review, skill and automation evidence (open) |
| [#4](https://github.com/teshvvv/daily-brief-skill/issues/4) | [#5](https://github.com/teshvvv/daily-brief-codex-skill/issues/5) | [E1 E2 E3 E5] Review code, privacy boundaries and security (open) |
| [#5](https://github.com/teshvvv/daily-brief-skill/issues/5) | [#6](https://github.com/teshvvv/daily-brief-codex-skill/issues/6) | [E4 E6] Extend edge cases and failure handling (open) |
| [#6](https://github.com/teshvvv/daily-brief-skill/issues/6) | [#7](https://github.com/teshvvv/daily-brief-codex-skill/issues/7) | [E7 E8] Verify accessibility and strengthen CI (open) |
| [#7](https://github.com/teshvvv/daily-brief-skill/issues/7) | [#8](https://github.com/teshvvv/daily-brief-codex-skill/issues/8) | [A1 A2 A5] Extract and deduplicate commitments (open) |
| [#8](https://github.com/teshvvv/daily-brief-skill/issues/8) | [#9](https://github.com/teshvvv/daily-brief-codex-skill/issues/9) | [A3 A4 A6 A7] Explain priorities and plan around constraints (open) |
| [#9](https://github.com/teshvvv/daily-brief-skill/issues/9) | [#10](https://github.com/teshvvv/daily-brief-codex-skill/issues/10) | [A8 A9] Demonstrate natural language queries and benchmark results (open) |
| [#10](https://github.com/teshvvv/daily-brief-skill/issues/10) | [#11](https://github.com/teshvvv/daily-brief-codex-skill/issues/11) | [Y1 Y2 Y3] Assess Yahoo support and prototype a provider interface (open) |
| [#11](https://github.com/teshvvv/daily-brief-skill/issues/11) | [#12](https://github.com/teshvvv/daily-brief-codex-skill/issues/12) | [Y4 Y5 Y6 Y7] Validate Yahoo integration only if feasible (open) |
| [#12](https://github.com/teshvvv/daily-brief-skill/issues/12) | [#13](https://github.com/teshvvv/daily-brief-codex-skill/issues/13) | [E9 E10 A10] Package and demonstrate the next release (open) |
| [#13](https://github.com/teshvvv/daily-brief-skill/issues/13) | [#14](https://github.com/teshvvv/daily-brief-codex-skill/issues/14) | [C10] Audit the evidence pack against the rubric (open) |

## Legacy issue closure

On 12 December 2026, the 12 remaining open items in the original issue tracker received individual closure comments linking to their successors above. The old tracker now has 13 closed issues. Only the already completed successor for [old issue 5](https://github.com/teshvvv/daily-brief-skill/issues/5#issuecomment-7652562201) was marked completed during this cleanup. The other 11 were retired in the old repository with work continuing in the new one. Original PR discussions remain separate. The table records status at migration.
