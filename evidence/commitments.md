# Commitment extraction baseline

[Fixture commit](https://github.com/teshvvv/daily-brief-codex-skill/commit/2abb32f) · [Messages](../tests/fixtures/inbox.json) · [Labels](../tests/fixtures/expected.json) · [Frozen prompt](../tests/fixtures/prompt.txt)

Run `node tests/commitments.test.js` from the repository root. The [offline baseline](../commitments.js) reads normalized same-day English messages with shared thread keys and HH:MM times. It handles explicit requests, sent promises, corrections repeating the same action and whole-thread closures. It assumes distinct update times for conflicting changes. It cannot reliably infer paraphrases, negation, quoted text, partial closures or identity across unrelated thread keys. Keep it separate from live inboxes.

Ten fictional messages yielded five matches, zero misses and zero extra predictions in both chronological and reversed input order. Precision and recall were each 5/5. Both orders use the same records. The test consumed each matching thread, action and deadline once. A duplicate cannot replace a separate promise with the same deadline. Empty denominators return null. The labels were visible during development, so these numbers describe regression coverage only.

## Reasoning comparison · issue 3

The current session exposes no selectable effort control or per-run usage. No model trials were run. Model errors, timing and token comparisons are unavailable. Keep the comparison open. For a future controlled trial, give each fresh session only the frozen prompt and inbox, without repository access or labels. Hold the exact model and output schema constant, follow the alternating order in [the protocol](model-usage.md) and score JSON responses with the same one-to-one matcher. Retain malformed responses as failures.
