# Prompt and outcome log

## DP-001

**12 December 2026 · Plan and Document · [Issue 1](https://github.com/teshvvv/daily-brief-skill/issues/1)**

Public-safe task summary, paraphrased from the request and the accepted plan. Establish evidence tracking before further engineering. Map the four workstreams to GitHub milestones and issues with acceptance criteria. Keep optional provider work separate.

The participant selected evidence capture as the first activity. Codex grouped 37 work IDs by reviewable outcome into 13 issues across five milestones. The [register](model-usage.md) distinguishes the session description from unverified settings. The [work plan](backlog.md) links to acceptance criteria. Check coverage with `node tests/evidence.test.js`. CI links belong on the PR. No model comparison or unattended execution is claimed here.

For future runs, copy the [template](run-template.md), assign the next ID and link it from the register. Preserve exact prompts only when safe for public release.

## DP-002

12 December 2026 IST · Review · [Issue 4](https://github.com/teshvvv/daily-brief-skill/issues/4) · Base 445f486

Paraphrased request approved by the builder. Review architecture, privacy and untrusted content. Rank findings, fix reproducible defects and request a Codex PR review. Use fictional inputs, preserve the offline demo and check both layouts. See the [register](model-usage.md) for settings.

Six new planner cases failed on the starting code. All 18 planner and two evidence tests passed after fixes. Offline Chromium passed at 390 and 1280 CSS pixels, including fictional markup and a different conflicting pair. [Ranked findings and limitations](../docs/review-04.md). External review status belongs on the PR.

[PR 15](https://github.com/teshvvv/daily-brief-skill/pull/15) · [CI passed](https://github.com/teshvvv/daily-brief-skill/actions/runs/48951976467) · [Initial Codex review error](https://github.com/teshvvv/daily-brief-skill/pull/15#issuecomment-7648162904). GitHub API and git ls-remote both resolved the same 64-character commit ID that the reviewer could not resolve. Cause unconfirmed. This error does not constitute a review. Check the PR for retry results.

## DP-003

Adopt the SHA-1 repository and preserve evidence. See the [exchange register](exchanges.md) and [verified issue crosswalk](migration.md). The initial date comparison caught a one-day shift. Resubmitting each milestone with an evening UTC timestamp restored the original dates. GitHub denied Pages activation. Historical issue and PR links below refer to the original project.

## DP-004

12 December 2026 · Ship · [Migration PR](https://github.com/teshvvv/daily-brief-codex-skill/pull/15). The builder enabled Pages and removed the one-approval requirement. Requested a retry. First clock observation 10:08:07 UTC. GitHub reported zero required approvals, returned the DayPilot dashboard and confirmed the [safety merge](https://github.com/teshvvv/daily-brief-codex-skill/pull/1) at 10:08:37 UTC. This supersedes the earlier Pages activation failure. See the PR for final checks. Exact conversation timing and token counts are unknown.

## DP-005

12 December 2026 · Build and Test · [Issue 6](https://github.com/teshvvv/daily-brief-codex-skill/issues/6) · Base 5dd2587. First clock sample 10:11:18 UTC. The builder requested the next activity. Test stale mail, partial providers, untrusted content and time conversion using fictional records. Check whether opening a PR alone triggers Codex. Exact duration, model variant, reasoning effort and input, output, cached, reasoning and total tokens unavailable.

Added 15 planner cases. Eleven failed against the baseline before fixes. The updated suite passed 33 planner and three evidence checks under UTC, America/Los_Angeles and Asia/Kolkata. Offline Chromium passed at 390 and 1280 CSS pixels, including the missing-mail warning and inert markup. The demo now merges a UTC event with its IST copy. These are synthetic checks, excluding live API failures, semantic matching and model-level prompt injection. See [failure rules](../docs/design.md) and the linked issue for CI and review status.

[PR 16](https://github.com/teshvvv/daily-brief-codex-skill/pull/16) triggered CI automatically. No Codex activity was visible before an explicit review request. The [Codex finding](https://github.com/teshvvv/daily-brief-codex-skill/pull/16#discussion_r4898074432) identified recurring meetings accidentally merged after midnight clipping. Two additional regression cases failed for clipping and sub-minute rounding. The fix uses the original millisecond offset for identity and rounded minutes for scheduling. Final local result was 35 planner and three evidence tests.

## DP-006

12 December 2026 · Test and Automate · [Issue 7](https://github.com/teshvvv/daily-brief-codex-skill/issues/7) · Base 0b5159c · First UTC observation 10:20:43. The builder asked to continue. Exercise keyboard focus, semantic cues, contrast and responsive layouts, then run browser checks in CI. Exact start, end, duration, model variant, effort and token breakdown are unavailable.

Baseline observations included duplicate explanation labels, focus jumping from the middle task to the first, and 19 pixels of potential overlap between the text area and the sun at 768 pixels. Updated focus handling, region names, timing descriptions, progress status, control borders and tablet styling. Chromium checks passed locally at 320, 390, 768 and 1280 CSS pixels with a minimum sampled text ratio of 5.36 to 1. The checks exercise semantic exposure and keyboard behavior, not speech output or physical devices. See the linked issue for CI evidence.

The [first hosted browser run](https://github.com/teshvvv/daily-brief-codex-skill/actions/runs/48962847227) stopped before the tests. Playwright 1.56 did not support the Ubuntu 26.04 runner. Pinning the runner to Ubuntu 24.04 preserves the browser checks.

## DP-007

12 December 2026 · Document · Pause engineering work, match and close old tracking copies, then resume. GitHub REST reads verified the title, milestone and destination state before each closure, and the comments and final count afterwards. See the [crosswalk](migration.md). Exact timing, token counts and effort unknown.

## DP-008

12 December 2026 · 13:48 UTC checkpoint · Review, Fix, Test · Paraphrased request to close legacy PR 15 and trace alert 1 to the migrated project. Compare the reported build line with both main branches, restrict bundling to the three known files and verify each offline release stays byte-identical. GitHub CLI for cross-repository checks and Node for synthetic template tests. GPT-6 family per session, exact model, effort and tokens unknown.

Both builds matched their respective checked-in releases with cmp. Node tests and offline Chromium passed at 1280 and 390 pixels in both repositories, plus 768 and 320 in the active project. GitHub denied direct alert reads, so the alert states remain unknown.

## DP-009

12 December 2026 · 14:53 UTC · Review and Test · Code scanning alert 1. The public-safe request asked to inspect the flagged build-script location and implement or reject the finding. GitHub CodeQL reports a bad HTML filtering regexp, but the checked-out `build.js` contains no HTML-tag regexp. It validates an exact fixed footer and embeds only the fixed repository script list.

The alert commit is not present in the shallow local checkout, and the observed source line differs from the alert location. Node tests and the offline build pass. No source edit is needed because the reported implementation is no longer present; the finding is recorded as stale or false positive rather than suppressed by source changes. Exact model, effort and token counts are unknown.

## DP-010

12 December 2026 · 15:01 UTC checkpoint · 6762be0 · Review and Test · #5 E1 E2 E3 E5. Paraphrased prompt to resume the open backlog. Review privacy and coverage boundaries with synthetic records, rank findings, require explicit calendar completeness before proposing time and test offline rendering. Use GitHub for review history and Node and Chromium for repeatable checks. GPT-6 family per session, exact model, effort, tokens and duration unknown.

The missing-coverage test failed before the change. All 36 planner cases then passed. Offline Chromium passed at 320, 390, 768 and 1280 pixels. See [ranked findings](privacy-review.md).

## DP-011

12 December 2026 · 15:04 UTC checkpoint · Build and Test · #8 and #3. Continue the backlog with a deterministic extraction baseline on frozen fixture 2abb32f. Count missed and extra actions with one-to-one matching. Node allows repeatable scoring without provider access. GPT-6 family per session, exact model, reasoning effort, token counts and elapsed time unknown.

Frozen fixture 2abb32f yielded five exact matches with zero missed or extra predictions in both input orders. [Limitations and protocol](commitments.md). No model trials.

## DP-012

12 December 2026 · 15:12 UTC checkpoint · e8db236 · #9 A3 A4 A6 A7 · Build and Test. Paraphrased request to proceed with priority explanations and constraints. Use synthetic before and after records to verify settlement, replies and a moved meeting. Check timing and source details in Node and offline Chromium. GPT-6 family per session, exact model, effort, token counts and elapsed time unknown.

On the regular day, open each priority to compare its source, reason and deadline. Switch to Morning updates. Two explicit closures remove the invoice and venue tasks. Both calendar copies now show 09:15. The 30-minute proof task cannot fit in 15 minutes. These are curated snapshots, with no live messages, payment verification or calendar writes. The planner consumes priority and closure flags supplied by the fixture. The reschedule assumes both calendars have refreshed.

All 38 planner cases passed. Offline Chromium verified the ranking details, updated scenario, overlap warning, missing coverage and reset at 320, 390, 768 and 1280 pixels. Lowest sampled contrast ratio 5.36.

## DP-013

12 December 2026 · 16:16 UTC checkpoint · 21e1c83 · #10 A8 A9 · Test and Document. Paraphrased request to continue with three grounded questions and reproducible results. Compare a Codex-written example with deterministic answers from the same fictional regular day. Check completion, conflicts, rescheduling and incomplete coverage in Chromium. Use Node for labelled extraction counts. GPT-6 family per session, exact model, effort, duration and token counts unknown.

[Results and reproduction](questions.md). An initial browser run repeated the keyboard test after changing focus. Removed the duplicate call and retained the original full keyboard test. Seven cases passed at all four widths. Extraction matched five of five labels. Model examples were not independently scored.

## DP-014

12 December 2026 · 16:54 UTC checkpoint · 57c8eac · #4 C5 C6 C7 C8 · Review and Automate. Paraphrased request to document the Codex review, apply the skill to fictional inputs and verify unattended execution. Use GitHub review and Actions records, read-only schedule metadata and a fixture-only skill walkthrough. Keep private task details out of Git. GPT-6 family per session, exact model, reasoning effort, elapsed time and token counts unknown.

[Review, output and status](skill-run.md). Verified the P3 disposition and automated push run. The fictional output retained the conflict and withheld work slots. Personal schedule enabled with no completed run at inspection.

## DP-015

12 December 2026 · 16:59 UTC checkpoint · 4318242 · #3 C4 · Test. Paraphrased request to address reasoning effort evidence before packaging. Check the frozen inputs and available controls, then test one-to-one scoring with synthetic outputs. GPT-6 family per session, exact ID, effort, tokens and elapsed time unknown.

No selectable effort trials were run. The [audit](model-usage.md#c4-availability-audit--12-december-2026) records limitations. Synthetic scorer checks include malformed output, a duplicate, mixed model IDs and missing metrics.

## DP-016

12 December 2026 · 17:02 UTC checkpoint · ae59be1 · #13 E9 E10 A10 · Ship. Paraphrased request to package the release after #3. Target v2.0.0 with a narrated fictional demo, clean archive, checksum, offline browser checks and live URL verification. Use Chromium, Piper, FFmpeg and GitHub releases. GPT-6 family per session, exact model, effort, token counts and duration unknown.

A clean candidate archive passed 50 Node tests, byte comparison, offline Chromium at four widths and a loopback server check. Browser policy blocked file navigation. Offline checks loaded the standalone HTML content directly. The recording used twelve browser views and local synthetic narration. FFmpeg decoded the final 119.8-second H.264/AAC file. See [transcript](../docs/walkthrough.md) and [release issue](https://github.com/teshvvv/daily-brief-codex-skill/issues/13) for publication checks.

## DP-017

12 December 2026 · 17:24 UTC checkpoint · 6045c44 · #14 C10 · Document and Ship. Paraphrased request to prioritize the submission audit. Check official criteria, public links, eight stages, privacy and model records, then prepare a human checklist. Use GitHub, anonymous HTTP, Node and offline Chromium. GPT-6 family per session description, exact ID, effort, duration and token counts unknown.

[Audit and human checklist](submission.md). All eight stages have public evidence. Replaced legacy CI links in the stage table and updated reproduction counts. The released ZIP passed 50 tests and four offline widths. No submission was made.

## DP-018

12 December 2026 · 17:45 UTC checkpoint · be20374 · #3 follow-up. Prepare an exact-label comparison after the participant identified five selectable positions. Verify the frozen prompt and balanced order with Node. The interface displayed GPT-6.3 Astra and Light. This observation cannot identify the runtime for past exchanges. No measured trials, timing or token totals yet.

The [nine-run protocol](astra.md) passed synthetic scoring checks for order, model consistency, malformed replies and duplicates. The combined input matched the frozen files byte for byte. No participant responses were scored.

## DP-019

12 December 2026 · 18:19 UTC checkpoint · b37ec1f · #3 and #14 follow-up. Score nine participant-reported runs against the frozen fictional labels. Preserve actual order and publish counts, times, limitations and recommendations without raw replies. Node for exact matching and Python for descriptive plots. Participant-reported GPT-6.3 Astra settings are separate from the analysis session (GPT-6 family, exact model and effort unknown). Token counts unavailable.

[Results](astra.md). All nine arrays passed, with 45 repeated matches and no misses or extras. Added an explicit replay mode because five positions differed from the plan. Reported order and missing token data limit interpretation.

## DP-020

12 December 2026 · 18:28 UTC checkpoint · 727fcc7 · #3 and #14 follow-up · Document. Paraphrased request to separate historical development, automated checks and participant-reported effort in the summary. Recompute each group from the nine sanitized records. GPT-6 family per session, exact ID, effort and tokens unavailable.

Confirmed three trials per setting, each with five matches and no misses or extras. Median times were 12.84 s for Light, 9.13 s for High and 8.07 s for Ultra.

## DP-021

12 December 2026 · 18:35 UTC checkpoint · 4624961 · Ship. Publish v2.0.1 with the same model and effort record as main. Confirm the archive contains the nine measurements and charts, test offline behavior and verify release links. Git, Node, Chromium and GitHub Releases. GPT-6 family per session description, exact model, effort, duration and tokens unknown.

A clean candidate ZIP passed 52 Node tests, release byte comparison, four offline Chromium widths and local serving. The three benchmark rows, nine measurements and timing chart were present. The Pages scheduling and partial coverage checks also passed.

## DP-022

13 December 2026 · 06:36 UTC checkpoint · 0781844 · #33 · Automate, Document and Ship. Paraphrased request to append a privacy-safe scheduled run record with separate timestamps and retain DP-014 unchanged. Use the existing observation, Git history and Node integrity checks. No new connector reads. Documentation session reports GPT-6 family. Exact runtime model, effort and token counts for the scheduled run are unavailable.

[DP-022](scheduled-run-2026-12-13.md) documents output observed in chat. Delivery status remains unknown. Compared DP-014 with commit 3105964 byte for byte. The candidate passed 53 tests, build parity, four offline browser widths and both local and live scheduling checks.

[Codex review](https://github.com/teshvvv/daily-brief-codex-skill/pull/34#discussion_r4902814199) found missing exchange provenance. Added [individual measurement records](exchanges.md#exchange-provenance--13-december-2026) and a regression check. The exact chat boundaries remain unknown.
