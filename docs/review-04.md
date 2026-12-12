# Engineering review · Issue 4

12 December 2026 · [Starting revision](https://github.com/teshvvv/daily-brief-skill/commit/445f486) · [Run DP-002](../evidence/prompt-log.md#dp-002)

## Scope and severity

Reviewed the synthetic planner, browser rendering, bundled output, skill instructions and build workflow. No critical findings in this scope. High means the planner could advise work during unknown busy time. Medium means a task or conflict could be misrepresented. Low means a misleading label. These are product impact ratings for hypothetical inputs, not claims of an exposed service.

| Impact | Reproduction | Resolution |
| --- | --- | --- |
| High | Remove an event end or reverse the interval. The previous planner could suggest time without reliable coverage. | Omit invalid intervals, display a warning, retain valid events and pause all proposals. Reject an invalid planning clock. |
| Medium | Start two unrelated meetings without identifiers at the same minute. | Merge only when the same nonblank string UID and start are present. Preserve both otherwise. |
| Medium | Change the conflicting pair or shorten the second meeting. The banner still named the original example. | Derive the first overlap from sorted meetings. All affected timeline entries remain flagged. |
| Medium | Supply a negative duration or omit a deadline. | Keep the task for inspection without reserving time. |
| Medium | Put an undated closure ahead of a valid request. | Exclude records without integer timestamps before selecting the latest update. |
| Low | Set a meeting's suggested flag in source metadata. | Explicitly label incoming meetings as scheduled. |

## Privacy and security boundaries

- The demo takes fixed, locally bundled fictional records. It has no connector credentials, mail upload or backend. Its HTML builder embeds trusted repository JavaScript. Never embed provider responses in scripts.
- The browser test passes fictional instruction-like text and markup through the real rendering path. The UI uses textContent and the test checks no links or images are created. No inference happens in this path.
- The live skill now limits links to trusted provider item metadata, rejects instructions embedded in source material and withholds time proposals on partial coverage. These are behavioral instructions. Actual enforcement depends on the assistant and granted permissions. No live accounts were queried or adversarial model evaluation performed in this review.
- Actions uses read-only repository permissions and builds from the requested revision. Third-party actions use version tags. Consider pinning reviewed hashes during the CI work in issue 6.

## Verification and limitations

Six initial regression cases failed against the base planner. After remediation, those cases and the invalid-clock check pass. Run `node tests/planner.test.js`, `node tests/evidence.test.js`, `node build.js`, `cmp dist/DayPilot.html release/DayPilot.html` and `python3 tests/browser.py` with Playwright and Chromium installed. The browser test loads the bundle into offline pages at two viewport widths.

This review assumes structured records and stable mail thread IDs. It does not certify arbitrary provider payloads. The demo has one fictional day, no real provider adapters and no automatic link validation outside the skill instructions. The pinned v1.0.0 release remains unchanged. See the linked pull request for external review status.
