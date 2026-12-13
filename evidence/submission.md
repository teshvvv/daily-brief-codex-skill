# DayPilot 2.0.2 · Submission audit

13 December 2026 · [Challenge](https://www.geeksforgeeks.org/build-with-codex-access-code) · [Submission form](https://docs.google.com/forms/d/e/1FAIpQLScmhNGybHj5MBDIqfYy_u_bZWBR7xec9_VbiInaSVbRYESVjg/viewform) · [Issue 14](https://github.com/teshvvv/daily-brief-codex-skill/issues/14)

**Public materials ready for human review.** The three required project links are accessible. The [nine-run comparison](astra.md) is complete. Its timing results are sensitive to execution order. The weights below come from the organizer. No judging score is predicted.

## Form checklist

Enter personal details only in the official form. The project title and three URLs below are ready to copy.

- [ ] Name — use the participant's full name.
- [ ] Codex Account Email — match the address used for registration.
- [ ] Workshop Attendance Date — verify the date and submit within one month of attendance.
- [ ] Project Title — DayPilot · Daily Brief
- [ ] GitHub Repository Link — https://github.com/teshvvv/daily-brief-codex-skill
- [ ] Codex Evidence Pack Link — https://github.com/teshvvv/daily-brief-codex-skill/blob/main/evidence/CODEX-EVIDENCE-PACK.md
- [ ] Live Project URL / Runnable Release Link — https://teshvvv.github.io/daily-brief-codex-skill/

Before submitting, confirm individual authorship, that this was a new project started within the challenge window, and that all public content is yours to share. Check the links signed out. Submit once and keep the confirmation private.

## Rubric review

| Category | Weight | Evidence and limitation |
| --- | ---: | --- |
| Lifecycle coverage and depth | 30 | The [eight-stage record](CODEX-EVIDENCE-PACK.md#eight-stages) connects the initial risk to acceptance tests, a review correction, release and unattended CI. Early decisions are retrospective. |
| Codex capability use and fit | 25 | [Skill output and review](skill-run.md) show Codex interpreting a fictional thread and identifying a duplicate evidence ID. Node handles repeatable scoring. The browser demo uses three fixed questions. [DP-022](scheduled-run-2026-12-13.md) records observed scheduled output. Independent delivery remains unverified. |
| Model and reasoning-effort discipline | 20 | [Nine reported trials](astra.md) matched 45/45 repeated labels. The [usage register](model-usage.md) distinguishes participant settings from unknown backend details. Order varied from the plan. No speed or cost advantage is established. |
| Working result and engineering craft | 15 | [Release](https://github.com/teshvvv/daily-brief-codex-skill/releases/tag/v2.0.2) includes tests for the dated evidence and offline browser checks at four widths. [Setup](../README.md) covers local serving. Physical device coverage remains unknown. |
| Problem worth solving and originality | 10 | [Design](../docs/design.md) addresses duplicate meetings and misleading free time. Switch from Regular day to Google Calendar offline to see known meetings preserved and suggested slots withdrawn. Time savings and market uniqueness have not been measured. |

## Verification record

13 December 2026 · The participant approved the live demo and two-minute walkthrough after personal review. [DP-022](scheduled-run-2026-12-13.md) adds the subsequent operational observation without replacing the earlier checkpoint. This is separate from submitting the competition form.

The 2.0.1 candidate passed 52 Node tests, build parity and the same four offline widths. See [DP-021](prompt-log.md#dp-021). The original 2.0.0 audit follows.

- At release commit 6045c44, the public repository had 51 reachable commits. The first recorded author date was 12 December 2026. [History](https://github.com/teshvvv/daily-brief-codex-skill/commits/main/), [AGENTS.md](../AGENTS.md), source and [tests](../tests/planner.test.js) are included. Commit dates alone cannot certify eligibility.
- Anonymous HTTP checks returned 200 for the repository, history, agent instructions, evidence pack, Pages, release, [review PR](https://github.com/teshvvv/daily-brief-codex-skill/pull/20) and [Actions run](https://github.com/teshvvv/daily-brief-codex-skill/actions/runs/48996771641). Historical migration links to the private predecessor may require permission. No required submission link depends on it.
- Downloaded the named ZIP, standalone HTML, MP4 and transcript using the release's pinned distribution commit. All four SHA-256 checks passed. From an empty directory, the ZIP passed Node tests, build parity and offline browser checks at 320, 390, 768 and 1280 pixels. Pages and localhost both suggested 09:00–09:30 on the regular day and paused suggestions with missing coverage.
- A text scan of all 51 reachable revisions for email addresses and common credential patterns found only the reserved fixture address in the Git format test. Author addresses were masked. This limited scan cannot establish ownership or rule out every sensitive string. Keep employer code, customer data, private mail and credentials out of the submission.
