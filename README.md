# DayPilot · Daily Brief

[Launch the interactive demo](https://teshvvv.github.io/daily-brief-codex-skill/) · Fictional data, no sign-in required. Try **Overlapping meetings** and **Google Calendar offline**.

Turn yesterday’s email and calendar activity into a short plan for today. Ask for a full briefing or a quick update before your next meeting. Times use India Standard Time (Asia/Kolkata), even while travelling.

[What changed in 2.0.2](CHANGELOG.md) · [Walkthrough transcript](docs/walkthrough.md) · [Codex evidence](evidence/CODEX-EVIDENCE-PACK.md)

[Competition submission checklist and rubric audit](evidence/submission.md)

## Try the offline demo in one minute

Download DayPilot-v2.0.2.zip from the [runnable release](https://github.com/teshvvv/daily-brief-codex-skill/releases/tag/v2.0.2). Extract the ZIP and open `release/DayPilot.html` in a desktop browser. The same folder includes a [two-minute narrated walkthrough](release/Walkthrough.mp4). No sign-in, installation or network access is needed. If your browser blocks local files, serve the downloaded file from its folder with `python3 -m http.server 8000 --bind 127.0.0.1` and visit http://127.0.0.1:8000/DayPilot.html.

1. Expand **Why this matters**. Compare the 10 AM meeting with its two sources. Check off the proofs and watch the venue task move to 9 AM.
2. Select **Overlapping meetings**. Both appointments stay visible and a warning identifies the half hour at risk.
3. Select **Google Calendar offline**. The planner keeps known meetings and withdraws all proposed times. Reset to replay.

4. In the live demo or the current checkout, select **Morning updates**. A payment confirmation and a sent reply clear two tasks. The review moves to 09:15, leaving too little time for the proofs. Expand **Why this matters** to see the source and ranking rule. The demo uses fictional snapshots with explicit completion flags.
5. Reset and scroll to **Ask about this day**. Choose one of three questions, then change the scenario to see the answer update. Compare the [rule-based results and Codex examples](evidence/questions.md).

![DayPilot with fictional mail and a consolidated timeline](docs/demo-1280.png)

[Phone view](docs/demo-390.png) · [Architecture](docs/design.md) · [Codex evidence pack](evidence/CODEX-EVIDENCE-PACK.md) · [CI runs](https://github.com/teshvvv/daily-brief-codex-skill/actions)

The demo uses a fictional Monday and pre-classified records. It demonstrates the planning rules locally. The separate skill below performs the live, model-driven briefing through the assistant's connectors.

## Reproduce the build

Use Node.js 22 or later from the project root. No npm install is needed.

```sh
node tests/planner.test.js
node build.js
```

Open `dist/DayPilot.html`. Run the browser suite from the repository root in a Python virtual environment.

```sh
python3 -m pip install playwright==1.56.0
python3 -m playwright install --only-shell chromium
python3 -B tests/browser.py
```

Set `CHROMIUM_PATH` to use a local Chromium executable instead. The suite refreshes the desktop and phone screenshots. GitHub Actions runs these checks on pushes and pull requests before uploading the standalone HTML.

## Keyboard and accessibility

Tab to Scenario and use the arrow keys to change examples. Tab to Reset demo and press Enter to restore the initial plan. Space completes a focused checkbox. Enter toggles a focused explanation. After completing a task, focus moves to the next task, the previous task if you finished the last row, or Reset demo when none remain.

[Browser checks](tests/accessibility.py) exercise focus, named regions, timing descriptions, warnings, progress updates, layout and sampled solid-color contrast. These automated checks do not establish full WCAG compliance or replace testing with assistive technology.

## Live skill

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

Any scheduled ChatGPT task runs separately. Updating this repository does not change that task. For a new setup, use a scheduler with connector access, supply the skill instructions and select daily at 7 AM in Asia/Kolkata. Check for existing tasks first to avoid duplicates.

The skill requests read-only operations. Actual permissions are controlled by the assistant and providers. Choose read-only scopes where available. Keep generated briefs, tokens, email exports and personal data out of Git. Verify important financial and security alerts directly with the provider.

## Troubleshooting

- **Skill missing** — Check for a nested ZIP folder and restart Codex.
- **Source missing** — Check app authorization in the current workspace. Ask for a quick brief listing sources actually read.
- **Schedule looks empty** — Confirm the relevant calendars are accessible and the date is correct in IST before treating a gap as free time.
