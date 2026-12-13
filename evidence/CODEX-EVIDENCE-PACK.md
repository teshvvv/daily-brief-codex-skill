# DayPilot · Codex evidence pack

[Launch the interactive demo](https://teshvvv.github.io/daily-brief-codex-skill/) · Fictional data, no sign-in required. Try **Overlapping meetings** and **Google Calendar offline**.

Solo project · Updated 13 December 2026 · [Repository](https://github.com/teshvvv/daily-brief-codex-skill) · [Runnable release and video](https://github.com/teshvvv/daily-brief-codex-skill/releases/tag/v2.0.2)

[Submission checklist and 100-point rubric audit](submission.md) · [Model usage and limitations](model-usage.md)

## Competition repository

[Migration audit](migration.md) · [Conversation register](exchanges.md) · [Git compatibility study](checkout.md) · [SHA mapping](commit-map.csv)

Use this repository for current work. The live demo runs from this repository. Historical CI records retain their original URLs. The downloadable release and active backlog are here.

[Nine-run effort comparison and timing charts](astra.md) · [DP-019](prompt-log.md#dp-019) · Included in v2.0.1

## Automation timeline

| Evidence | Observation (IST / UTC) | First Git record (IST / UTC) |
| --- | --- | --- |
| [DP-014 · 12 Dec 2026](skill-run.md) | 22:24 / 16:54 · Synthetic walkthrough and schedule inspection. First personal run pending. | [22:25:43 / 16:55:43](https://github.com/teshvvv/daily-brief-codex-skill/commit/3105964) |
| [DP-022 · 13 Dec 2026](scheduled-run-2026-12-13.md) | 07:00 / 01:30 scheduled. Output observed in chat. Evidence reviewed at 12:04:38 / 06:34:38. | [12:06:34 / 06:36:34](https://github.com/teshvvv/daily-brief-codex-skill/commit/39a710e8202b11d976c6301e7d613288999f69dc) |

The first commit timestamps document when each record entered Git. DP-014's exact file creation time is unavailable. DP-022 was created at 12:06:34 IST (06:36:34 UTC). Neither timestamp confirms notification delivery.

## Development records
[2.0.2 changelog](../CHANGELOG.md) · [Walkthrough transcript](../docs/walkthrough.md) · [DP-016](prompt-log.md#dp-016) · [DP-021](prompt-log.md#dp-021) · [DP-022](prompt-log.md#dp-022)

[Codex review, fictional skill run and verified CI status](skill-run.md) · [DP-014](prompt-log.md#dp-014)

[Three questions, model examples and reproducible benchmark](questions.md) · [DP-013](prompt-log.md#dp-013)

[Priority explanations and morning updates](prompt-log.md#dp-012) · [Planner tests](../tests/planner.test.js) · [Browser tests](../tests/browser.py)

[Commitment extraction and frozen evaluation](commitments.md) · [DP-011](prompt-log.md#dp-011)

[Privacy and calendar coverage review](privacy-review.md) · [DP-010](prompt-log.md#dp-010)

[Accessibility and browser CI](prompt-log.md#dp-006) · [Keyboard tests](../tests/accessibility.py) · [Issue 7](https://github.com/teshvvv/daily-brief-codex-skill/issues/7)

[Issue 6](https://github.com/teshvvv/daily-brief-codex-skill/issues/6) expands coverage to 35 planner cases and three evidence checks. See [DP-005](prompt-log.md#dp-005) for time zones and limitations. These interim counts predate the 2.0 release.

[Work plan and issues](backlog.md) · [Model usage and decision rules](model-usage.md) · [Prompt log](prompt-log.md) · [Run template](run-template.md)

The table covers the project through 2.0. Some historical migration records reference the private predecessor. The stage evidence below uses the public project.

## Problem and decisions

A morning scan across multiple inboxes can turn one invitation into several apparent commitments. An unavailable calendar can look like free time. DayPilot asks what needs a reply and when there is enough verified time to do it. The builder chose an on-demand skill, separate scheduling and public distribution. Public examples use fictional inputs. DP-022 reports aggregate operational observations only.

## Eight stages

| Stage | Codex contribution | Evidence |
| --- | --- | --- |
| Understand | Translated the user's frustration with fragmented inboxes into two specific risks, duplicate commitments and false availability. | [Acceptance criteria](../docs/design.md) |
| Plan | Separated live interpretation from a deterministic simulation. Kept private data outside the demo. | [Agent instructions](../AGENTS.md) and [architecture](../docs/design.md) |
| Build | Wrote a portable skill, structured fixtures, a planner and a browser UI. | [Skill](../SKILL.md), [planner](../planner.js), [inputs](../sample.js), [UI](../ui.js) |
| Test | Ran Node boundary tests and offline Chromium interaction checks. | [Planner tests](../tests/planner.test.js), [browser checks](../tests/browser.py) |
| Review | Codex identified a duplicate run identifier. Corrected the links and added a uniqueness test. | [Finding](https://github.com/teshvvv/daily-brief-codex-skill/pull/20#discussion_r4899044430), [disposition](skill-run.md#review-and-correction), [regression](../tests/evidence.test.js) |
| Document | Wrote installation instructions, assumptions and a judge walkthrough. | [README](../README.md) |
| Ship | Published the runnable archive, narrated walkthrough and checksums. | [Release](https://github.com/teshvvv/daily-brief-codex-skill/releases/tag/v2.0.2), [changelog](../CHANGELOG.md), [transcript](../docs/walkthrough.md) |
| Automate | GitHub Actions ran tests, built the offline page and checked release parity on push. | [Workflow](../.github/workflows/check.yml), [public run](https://github.com/teshvvv/daily-brief-codex-skill/actions/runs/48996771641), [CI scope](skill-run.md#unattended-automation), [scheduled output](scheduled-run-2026-12-13.md) |

## Model and effort record

| Work | Model or tool | Reasoning effort | Purpose or result |
| --- | --- | --- | --- |
| Original brief and skill | Codex, exact model unverified | Not recorded | Interpret requests from authorized mail and calendar sources. |
| Demo planning, implementation, review and documentation | Codex, GPT-6 family per session description | Not recorded | Translate constraints into planner rules and investigate failures. |
| Automated checks | Node.js and Chromium in GitHub Actions | Not applicable | Verify planner behavior, browser interactions and release parity. |
| Benchmark runs 1, 4, 9 | GPT-6.3 Astra | **Light** | 15/15 matches · 12.84 s median |
| Benchmark runs 2, 5, 8 | GPT-6.3 Astra | **High** | 15/15 matches · 9.13 s median |
| Benchmark runs 3, 6, 7 | GPT-6.3 Astra | **Ultra** | 15/15 matches · 8.07 s median |

**All three settings matched the same five actions in every trial.** The participant reported the model, effort and elapsed time for each run. The last run was fastest in every round, so the timings alone cannot establish a speed advantage. Token counts and backend model IDs were unavailable.

The benchmark settings apply only to these nine runs. Earlier development sessions did not record effort. See the [run data and timing charts](astra.md), [model usage register](model-usage.md) and [Codex review](skill-run.md#review-and-correction).

## Reproduction notes

- The 2.0.2 release candidate passed 53 Node tests across planning, build, commitments and evidence. See the [audit](submission.md#verification-record).
- Browser checks passed at 320, 390, 768 and 1280 CSS pixels. Chromium blocked direct file navigation in the development environment. The test loaded the bundled HTML into an offline page. Physical mobile devices were not tested.
- The first workflow checkout could not resolve the 64-character revision. The corrected workflow initializes Git with the matching hash format and verifies the checked-out revision. The retry ran tests, built the HTML and uploaded the artifact.
- The demo does not evaluate live extraction accuracy or unattended delivery.

## One-minute walkthrough

Open DayPilot.html. Inspect the sources for the 10 AM meeting and complete the proofs. The venue task moves from 11 AM to 9 AM. Change to overlapping meetings and check the 10:30–11 AM warning. Switch to Google Calendar offline and confirm no suggested slots remain.
