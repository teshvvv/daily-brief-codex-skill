# Model usage and decisions

## Register

| Run | Date (IST) | Work | Model evidence | Effort | Choice and validation |
| --- | --- | --- | --- | --- | --- |
| DP-009 | 2026-12-12 | CodeQL alert review | Codex, GPT-6 family per session description | Unknown | Inspected the alert metadata and source, then ran Node tests and the build. |
| [DP-007](prompt-log.md#dp-007) | 2026-12-12 | Document | Codex, GPT-6 family per session description | Unknown | GitHub API verification for the legacy backlog. |
| [DP-008](prompt-log.md#dp-008) | 2026-12-12 | Review, Fix, Test | Codex, GPT-6 family per session description | Unknown | Source comparison and regression tests. Tokens and elapsed time unknown. |
| [DP-010](prompt-log.md#dp-010) | 2026-12-12 | Review, Test | Codex, GPT-6 family per session description | Unknown | Synthetic regression and browser checks. Token counts and elapsed time unknown. |
| [DP-011](prompt-log.md#dp-011) | 2026-12-12 | Build, Test | Codex, GPT-6 family per session description | Unknown | Node baseline only. Effort comparison unavailable. Tokens and duration unknown. |
| [DP-012](prompt-log.md#dp-012) | 2026-12-12 | Build, Test | Codex, GPT-6 family per session description | Unknown | Offline browser and planner checks. Token counts and elapsed time unknown. |
| [DP-013](prompt-log.md#dp-013) | 2026-12-12 | Test, Document | Codex, GPT-6 family per session description | Unknown | Fictional questions and deterministic checks. Tokens and duration unknown. |
| [DP-014](prompt-log.md#dp-014) | 2026-12-12 | Review, Automate | Codex, GPT-6 family per session description | Unknown | Direct skill instructions, GitHub Actions and status lookup. Timing and tokens unknown. |
| [DP-015](prompt-log.md#dp-015) | 2026-12-12 | Test | GPT-6 family per session description | Unknown | Protocol audit and synthetic scorer tests. No effort trials or usage measurements. |
| [DP-016](prompt-log.md#dp-016) | 2026-12-12 | Ship | GPT-6 family per session description | Unknown | Offline recording, video and archive validation. Tokens and elapsed time unknown. |
| [DP-017](prompt-log.md#dp-017) | 2026-12-12 | Document, Ship | GPT-6 family per session description | Unknown | Public link checks, fixture tests and release audit. Tokens and duration unknown. |
| [DP-019](prompt-log.md#dp-019) | 2026-12-12 | Test, Document | GPT-6.3 Astra per participant | Light, High, Ultra | Nine timed trials. No token data. Analysis session effort unknown. |
| [DP-020](prompt-log.md#dp-020) | 2026-12-12 | Document | GPT-6 family per session description | Not recorded | Recomputed trial medians. Token count unavailable. |
| [DP-021](prompt-log.md#dp-021) | 2026-12-12 | Ship | GPT-6 family per session description | Not recorded | Release packaging and verification. Token count unavailable. |
| [DP-022](prompt-log.md#dp-022) | 2026-12-13 | Automate, Document, Ship | Scheduled model unavailable | Not recorded | Two clock samples 63 seconds apart. Tokens and delivery latency unavailable. |
| [DP-018](prompt-log.md#dp-018) | 2026-12-12 | Test | GPT-6.3 Astra shown in client | Light shown in screenshot | UI observation only. No benchmark results. |
| [DP-006](prompt-log.md#dp-006) | 2026-12-12 | Test and Automate · E7 E8 | Codex, GPT-6 family per session description | Unknown | Chromium for keyboard and layout, computed colors for contrast and Actions for repeatability. |
| [DP-005](prompt-log.md#dp-005) | 2026-12-12 | Build and Test · E4 E6 | Codex, GPT-6 family per session description | Unknown | Compare synthetic planner outputs with Node assertions and verify the actual browser rendering with Chromium. |
| [DP-004](prompt-log.md#dp-004) | 2026-12-12 | Ship | Codex, GPT-6 family per session description | Unknown | Verify the user configuration via GitHub and check deployed assets against the build. |
| [DP-003](exchanges.md#dp-003--exchange-32) | 2026-12-12 | Ship and Document · migration | Codex, GPT-6 family per session description | Unknown | Compare both repositories with Git and REST, then verify mappings with Node. Token counts unknown. |
| [DP-001](prompt-log.md#dp-001) | 2026-12-12 | Plan and Document · C1–C3, C9 | Codex, GPT-6 family per session description. Exact variant unavailable. | Unknown, no visible selector | Used the existing session to organize requirements. Checked coverage with sets and GitHub API reads because counting IDs and verifying links have exact answers. |
| [DP-002](prompt-log.md#dp-002) | 2026-12-12 | Review · E1 E2 E3 E5 | Codex, GPT-6 family per session description | Unknown | Use synthetic regression cases and offline Chromium to verify planner and rendering behavior. |

Earlier work is summarized in the [original record](CODEX-EVIDENCE-PACK.md#model-and-effort-record). Do not infer historic settings from current defaults, response length or latency.

## Before choosing a setting

Prefer deterministic checks for IDs, dates, counts and file integrity. When settings are selectable, start low for bounded formatting, medium for test design and high for cross-provider ambiguity or security review. These are proposed choices. Record the visible selection and why before running. If a setting is hidden, record unknown. Log any change separately, including the observed failure that motivated it.

## Current experiment

[Nine runs completed](astra.md#results). All settings tied on the fictional task. The observed order departed from the plan.

[Use the nine-run Astra protocol](astra.md). The earlier six-run design below is retained for reproducibility.

## Historical six-run proposal · superseded

1. Freeze the fixture commit, labeled answers, prompt, model, tool access and output schema. Include duplicate requests, revised deadlines, resolved threads and irrelevant mail.
2. If the client exposes at least two effort levels, alternate their order over three fresh sessions per level. Hold other variables fixed. If unavailable, record the limitation and leave the comparison open.
3. Match each extracted action to one reference thread and deadline. Extra copies count as false positives. Missing references count as false negatives. Report raw counts, precision and recall, marking zero denominators undefined.
4. Report median elapsed time, correction counts and tokens only where measured. Retain failures. Compare quality before cost and record the decision. Small samples describe only these fixtures.

## C4 availability audit · 12 December 2026

[Issue 3](https://github.com/teshvvv/daily-brief-codex-skill/issues/3) permits documenting a blocked comparison. The [frozen prompt, messages and labels](commitments.md) match commit 2abb32f. CI checks all three SHA-256 digests. The current conversation reports the GPT-6 family only. It exposes no control for alternating effort in fresh sessions. Codex CLI 0.172.0-alpha.2 was present, but separate agent sessions were outside the permitted execution mode. No standalone API key was configured. The labels were already visible in this session.

| Setting | Completed / planned | Model errors | Median duration | Tokens |
| --- | --- | --- | --- | --- |
| Low | 0/3 | Unobserved | Unmeasured | Unknown |
| High | 0/3 | Unobserved | Unmeasured | Unknown |

No effort recommendation follows from these results. The deterministic extraction check measures fixture behavior only. This initial availability audit predates the participant-run client comparison.

### Repeat with a selectable client

Use six fresh contexts with the same exact model, no tools or repository access, and effort order low, high, high, low, low, high. For each, supply only the contents of prompt.txt followed by inbox.json. Preserve the original answer as a string, including invalid JSON. Keep trial records outside Git. Record the exact model separately with the results. Use null for unavailable measurements. Measure elapsed milliseconds from submission to completion. Count manual corrections required without altering the original answer.

Run `node tests/compare-effort.js < /path/to/trials.json` with a JSON array of six records shaped like this illustrative entry.

```json
{"model":"exact-model-id","effort":"low","response":"[]","ms":null,"tokens":null,"corrections":null}
```

The [scorer](../tests/compare-effort.js) rejects mixed models and wrong order. It matches thread, action and deadline once per prediction. Invalid output counts as a failed trial with five misses and undefined precision. Missing measurements suppress that group's median. Inspect per-trial errors before considering timing. Identical inputs across repetitions do not establish performance on other inboxes.
