# DayPilot PR 15 · Checkout compatibility
12 December 2026 · Git 2.56.1 · read-only diagnostic

GitHub advertised the same commit on refs/pull/15/head and refs/heads/review/planner-safety. The API confirmed the PR was open. The second [review failure](https://github.com/teshvvv/daily-brief-skill/pull/15#issuecomment-7648182912) named this commit.

```
7baf2c9bd55189582c8500a5ac09c6bb8eb585c75c687202c1721df23c0a8f92
```

| Source and fetch key | SHA-1 destination | SHA-256 destination |
|---|---|---|
| Local SHA-1 fixture, full ID | Pass | Remote ref missing |
| Local SHA-256 fixture, full ID | Remote ref missing | Pass |
| GitHub PR 15, full ID | Remote ref missing | Pass |
| GitHub refs/pull/15/head | Explicit algorithm mismatch | Pass |

A fresh shallow clone of the PR branch automatically selected SHA-256 and returned the exact commit. All successful fetch tests checked out FETCH_HEAD and compared the resulting commit ID. The fixture commits use the same empty tree contents and message. All operations used temporary checkouts without pushing.

## Reproduce

Run `bash evidence/check-formats.sh` for the synthetic comparisons. Run `bash evidence/check-formats.sh github` for both local and remote checks with Git supporting SHA-256. Mixed formats are expected to fail. The GitHub comparison pins the PR head above. If the branch advances, the head assertion will no longer match. The script leaves its scratch repositories in a temporary directory.

## Scope and next step

A mismatched checkout can make a real commit appear missing. The managed review service emitted a similar, higher-level message. Its checkout implementation and logs are unavailable. Neither a platform-wide limitation nor the specific cause of that service error has been proven. The [GitHub integration guide](https://developers.openai.com/codex/integrations/github/) did not identify a SHA-256 setting.

For support, include the PR URL, the two failed review links ([first](https://github.com/teshvvv/daily-brief-skill/pull/15#issuecomment-7648162904), [second](https://github.com/teshvvv/daily-brief-skill/pull/15#issuecomment-7648182912)) and the comparison table. Ask whether managed review initializes the checkout using the advertised object format and recognizes 64-character commit IDs. No credentials are needed. Keep the existing repository and use manual review while awaiting confirmation.
