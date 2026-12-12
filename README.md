# Daily Brief

Turn yesterday’s email and calendar activity into a short plan for today. Ask for a full briefing or a quick update before your next meeting. Times use India Standard Time (Asia/Kolkata), even while travelling.

[SKILL.md](SKILL.md) contains the complete skill. A compatible AI assistant reads these instructions and uses its own authorized mail and calendar tools. No scripts, API keys, background services or package installs are required.

## Connect your sources

In the assistant where you plan to run the skill, authorize read access to Outlook Email, Gmail, Outlook Calendar and Google Calendar. Verify the accounts selected. Outlook covers Hotmail messages delivered to that mailbox. Separate inboxes require separate access. Yahoo is excluded.

The skill checks incoming and sent mail from midnight yesterday through the current time, today's and yesterday's events, and the next seven days of calendar commitments. It groups duplicates, checks for later replies and skips routine promotions. Missing sources are reported so you can judge how complete the plan is.

## Install with Codex

1. Download the repository ZIP from **Code → Download ZIP** and extract it. Alternatively, clone the repository.
2. Copy the folder containing SKILL.md into your user skills directory and name it **daily-brief**. The final path must be `~/.agents/skills/daily-brief/SKILL.md` on macOS or Linux, or `%USERPROFILE%\.agents\skills\daily-brief\SKILL.md` on Windows. Back up local customizations before replacing a previous copy.
3. Start a new Codex session and try the first prompt below. To update, repeat the copy after downloading the latest version.

## Try it

| Prompt | What to expect |
| --- | --- |
| `$daily-brief Give me a quick brief and list the sources you read.` | Top actions, next appointment and coverage |
| `$daily-brief Plan my day.` | Yesterday’s decisions, unresolved replies, bills, security alerts, calendar conflicts and up to three priorities |
| `$daily-brief What changed since yesterday? Focus on deadlines.` | A focused review with dates and links where available |

**Example with fictional data**

> The proposal review moved to 11 AM IST. Send the revised estimate before the meeting.
>
> - Scheduled 11–11:30 AM · Proposal review
> - Suggested 10–10:30 AM · Check the estimate and prepare questions
> - Due Friday · Confirm the renewal amount
>
> Checked Outlook, Gmail and both calendars.

## iPad, Android and web

Open the original briefing conversation in the same account and workspace and ask “Give me my daily brief.” In a fresh chat without skill import, copy the instructions below the second `---` in SKILL.md and request a briefing. The app must support the connected sources. Installing on a laptop does not install a mobile app.

## Scheduling and privacy

The existing 7 AM IST ChatGPT task runs separately. Updating this repository does not change that task. For a new setup, use a scheduler with connector access, supply the skill instructions and select daily at 7 AM in Asia/Kolkata. Check for existing tasks first to avoid duplicates.

The skill requests read-only operations. Actual permissions are controlled by the assistant and providers. Choose read-only scopes where available. Keep generated briefs, tokens, email exports and personal data out of Git. Verify important financial and security alerts directly with the provider.

## Troubleshooting

- **Skill missing** — Check for a nested ZIP folder and restart Codex.
- **Source missing** — Check app authorization in the current workspace. Ask for a quick brief listing sources actually read.
- **Schedule looks empty** — Confirm the relevant calendars are accessible and the date is correct in IST before treating a gap as free time.
