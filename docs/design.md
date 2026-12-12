# From overlapping inboxes to a credible day plan

In the fictional example, a design review appears on two calendars. Counting both copies overstates workload. Treating a disconnected calendar as empty could create false free time.

## Acceptance criteria

- One meeting for duplicate provider copies, preserving all sources. Distinct overlapping meetings must remain visible.
- An updated or resolved thread supersedes an earlier request. Rank urgent tasks and fit work before its deadline, or explain why it cannot fit.
- With incomplete calendars, keep known events and suppress proposed work slots.
- Demonstrate the behavior without exposing an inbox or asking judges to sign in.

## Architecture

```mermaid
flowchart LR
 A[Authorized mail and calendars] --> B[Codex skill] --> C[Private live briefing]
 D[Fictional structured records] --> E[Filter and merge] --> F[Rank and schedule] --> G[Offline dashboard]
 H[Node tests] --> F
```

The two paths share a behavioral specification. The skill uses host tools and language understanding. The demo uses pre-classified data and deterministic JavaScript so a judge can reproduce edge cases. There is no mail upload, live API or model inference in the demo. Its fixed day runs from 09:00 to 17:00 IST. Times are integer minutes from midnight. Events are timed busy intervals on that day. The demo compares a shared UID and occurrence start, keeping the longest duration if copies disagree. It cannot reconcile unrelated IDs. A greedy planner favors earlier deadlines within each priority, without splitting work. It does not guarantee an optimal schedule.

## Input and failure rules · Issue 6

- The demo supplies an IST planning date as YYYY-MM-DD. Calendar intervals accept integer local minutes or two ISO timestamps with Z or explicit numeric offsets. Absolute intervals are clipped to the planning date and rounded outward to whole minutes. Times without a zone cannot establish availability.
- An empty event array represents a complete empty calendar only when the caller has checked coverage. Supply missing provider names in missing, or set calendarComplete to false when pagination stops early. Missing arrays, incomplete coverage and invalid intervals suppress all work suggestions. Valid meetings stay visible.
- Mail uses stable normalized thread IDs and integer minute offsets. A closure wins a same-minute tie. A strictly later request can reopen a thread. The demo cannot infer that unrelated thread IDs describe the same obligation.
- The planner selects only required display fields. The browser renders text literally. This does not remove secrets embedded in display text. Keep inputs fictional. The demo does not ingest real provider data or evaluate a live model.
