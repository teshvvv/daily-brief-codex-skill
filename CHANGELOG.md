# DayPilot 2.0.2 · 13 December 2026

[Live demo](https://teshvvv.github.io/daily-brief-codex-skill/) · [Narrated walkthrough](release/Walkthrough.mp4) · [Transcript](docs/walkthrough.md)

## 2.0.2 · Scheduled briefing evidence

The [automation timeline](evidence/CODEX-EVIDENCE-PACK.md#automation-timeline) preserves the original pending checkpoint and adds a separate sanitized observation. The participant reviewed and approved the live demo and narrated walkthrough. The application, skill and video are unchanged.

## 2.0.1 · Evidence update

- The [model and effort table](evidence/CODEX-EVIDENCE-PACK.md#model-and-effort-record) now distinguishes participant-reported settings, unrecorded development settings and deterministic checks.
- The [nine-run study](evidence/astra.md) includes sanitized measurements, timing charts and a replay option. All settings matched the five repeated actions. Run order limits speed comparisons.
- The [submission audit](evidence/submission.md) includes the updated results. The offline app, skill and narrated video are unchanged from 2.0.0.

## 2.0.0 · Changes since 1.0.0

- Ask three questions about the current day, with answers tied to fictional sources. The demo uses fixed rules. [Codex examples and measured results](evidence/questions.md) are documented separately.
- See priority explanations, resolved tasks and a moved design review in Morning updates. Missing coverage now pauses suggestions by default. Planner callers must explicitly confirm complete calendars.
- Navigate the planner by keyboard and retain focus after checking off tasks. Offline browser checks cover four widths from 320 to 1280 pixels.
- Build the standalone page from a fixed script list. CI verifies that the output matches the published HTML.
- Inspect [review findings and automation status](evidence/skill-run.md) and [effort comparison limitations](evidence/model-usage.md).

## Run or verify

Extract DayPilot-v2.0.2.zip and open release/DayPilot.html. The README includes local server instructions. The MP4 has synthetic English narration. No credentials are needed. The private skill requires separate authorization for Outlook and Google. Yahoo remains outside this release.

Compare the ZIP's SHA-256 digest with the release checksum file. From the extracted project root, run `node --test`, then `node build.js` and `cmp dist/DayPilot.html release/DayPilot.html` with Node 22 and a POSIX shell.
