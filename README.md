![A CRM with a live pipeline board, built by Claude Code on Elements: the pipeline board with a column per stage, each with its deal count and total value, and deal cards showing company, value, close date and owning rep.](https://elements.dev/demos/01a0f399-f3bb-7c53-af59-10b9fa312a32/poster?v=d2083e8029b6)

# A CRM with a live pipeline board, built by Claude Code on Elements

> Dealwren is a full-stack app built with Claude Code on Elements.

Contacts, companies and deals on a drag-and-drop pipeline board, with deal timelines, follow-up tasks, a morning task email and CSV export, all live.

Use this demo as inspiration, or as the starting point for your own app. Your agent creates a new app with this one as the scaffold, and you prompt it to add whatever features you want. The [demo page](https://elements.dev/demos/01a0f399-f3bb-7c53-af59-10b9fa312a32) has the prompt that built this app.

## Run it on your machine

Use a terminal or VS Code. Both end with your own copy of this app running.

### Terminal

Paste this into a terminal. It installs Elements, creates your copy of this app and starts it.

macOS and Linux:

```bash
curl -fsSL "https://elements.dev/install?create=dealwren&scaffold=demo-dealwren" | sh
```

Windows, in PowerShell:

```powershell
irm "https://elements.dev/install.ps1?create=dealwren&scaffold=demo-dealwren" | iex
```

If Elements is already installed:

```bash
elements create dealwren -scaffold=elementscode/demo-dealwren
cd dealwren
elements start
```

### VS Code

**1. Install Elements.** In VS Code, choose Terminal › New Terminal from the menu, paste the command for your system and press Enter.

macOS and Linux:

```bash
curl -fsSL https://elements.dev/install | sh
```

Windows:

```powershell
irm https://elements.dev/install.ps1 | iex
```

**2. Create your copy of this app.** Still in VS Code, open the command palette (Shift+Command+P on a Mac, Ctrl+Shift+P on Windows and Linux), type `new app`, select **Elements: New App** and press Enter. Paste this into the name box and press Enter:

```text
dealwren -scaffold=elementscode/demo-dealwren
```

Your copy of this app opens in VS Code with a terminal and Claude Code on the left.

**3. Start your app.** Paste this into that VS Code terminal and press Enter:

```bash
elements start
```

Your app opens in VS Code's browser.

The [getting started guide](https://elements.dev/start) shows each step with screenshots. Need help? Write to hello@elements.dev.

## How it's built

Dealwren needed owner and rep accounts, email invites, a pipeline board and deal timelines that update for everyone on the team, a CSV export, and a morning email of each rep's tasks. Each of those is a part of Elements, so the agent spent its 25 minutes on the CRM itself.

- **Live records.** Deals, timeline entries, contacts, companies and tasks are LiveTables. Dragging a deal to a new stage saves it and logs the stage change on the deal's timeline in one transaction, and a database trigger broadcasts each timeline entry, so the move shows on every open board, timeline and dashboard.

- **Morning task emails.** A one-line cron schedule runs a job at 8am that queues one email per rep listing the follow-ups due that day, keyed so each rep gets one email a day.

- **Invites by email.** The owner invites a rep by email from an `@rpc` function, and the invite link signs the new rep in.

- **Owner-only actions.** One guard on the signed-in user's role lets only the owner delete records or invite, and the owner downloads contacts as CSV.

- **Data from SQL files.** Migrations define the schema, seed an owner, two reps, five companies, ten contacts and fifteen deals with timelines and tasks, and add the timeline trigger. The project server applied each one as soon as it was saved.

## Why Elements

Elements is an integrated full-stack app framework and a project server. The project server checks the agent's work as it builds: it type-checks the server and browser code, analyzes the program, applies migrations and runs the tests, then reports the results to the agent. A security mistake, such as calling a server-only function from the browser, is a compile error. The agent reads the report and fixes its own mistakes before it tells you a feature is done. The same checks run on every feature you ask for next.
