# From overlapping inboxes to a credible day plan

A single training invite appeared three times across two calendar services during a private trial. Counting all three overstated the workload. Equally problematic, treating a disconnected calendar as empty could create false free time.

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
