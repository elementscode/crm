![Elements CRM: the pipeline board with a column per stage, each with its deal count and total value, and deal cards showing company, value, close date and owning rep.](https://elements.dev/demos/01a0f399-f3bb-7c53-af59-10b9fa312a32/poster?v=d2083e8029b6)

# Elements CRM

Elements CRM is an open source CRM for a sales team, with contacts, companies, a deal pipeline and follow-up tasks. One command runs your own copy. Use the CRM as it is, or ask an AI agent such as Claude Code for each change your business needs.

It has contacts, companies and deals on a drag-and-drop pipeline board, with deal timelines, follow-up tasks, a morning task email and CSV export, all live. The [Elements CRM page](https://elements.dev/apps/crm) shows each screen.

The app's code is open source and MIT licensed. You pay for the Elements tooling, and a free trial gets you started.

## Run it on your machine

Use a terminal or VS Code. Both end with your own copy of this app running.

### Terminal

Paste this into a terminal. It installs Elements, creates your copy of this app in a folder named `crm` and starts it.

macOS and Linux:

```bash
curl -fsSL "https://elements.dev/install?create=crm&from=crm" | sh
```

Windows, in PowerShell:

```powershell
irm "https://elements.dev/install.ps1?create=crm&from=crm" | iex
```

If Elements is already installed:

```bash
elements create crm -from=elementscode/crm
cd crm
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
crm -from=elementscode/crm
```

Your copy of this app opens in VS Code and starts. The files are on the left, the running app is in the middle, and the terminal and Claude Code are on the right.

The [getting started guide](https://elements.dev/man/start/setup) shows each step with screenshots. Need help? Write to hello@elements.dev.

## Change it

Open the `crm` folder in your agent and ask for a change in plain words. For example:

```text
Add a quote to each deal, with line items and a total. Let a rep download the quote as a PDF.
```

You can also point your agent at the repository of another Elements app and ask for one of its features in your CRM. The combined app uses one database.

## How it's built

The CRM needed owner and rep accounts, email invites, a pipeline board and deal timelines that update for everyone on the team, a CSV export, and a morning email of each rep's tasks. Each of those is a part of Elements, so the agent spent its 25 minutes on the CRM itself.

- **Live records.** Deals, timeline entries, contacts, companies and tasks are LiveTables. Dragging a deal to a new stage saves it and logs the stage change on the deal's timeline in one transaction, and a database trigger broadcasts each timeline entry, so the move shows on every open board, timeline and dashboard.

- **Morning task emails.** A one-line cron schedule runs a job at 8am that queues one email per rep listing the follow-ups due that day, keyed so each rep gets one email a day.

- **Invites by email.** The owner invites a rep by email from an `@rpc` function, and the invite link signs the new rep in.

- **Owner-only actions.** One guard on the signed-in user's role lets only the owner delete records or invite, and the owner downloads contacts as CSV.

- **Data from SQL files.** Migrations define the schema, seed an owner, two reps, five companies, ten contacts and fifteen deals that each have a timeline and tasks, and add the timeline trigger. The build server applied each migration when its file was saved.

## Why Elements

Elements is a build server, full stack framework, Postgres database and deployment, engineered as one system. The build server checks the agent's work as the agent builds: it type checks the server and browser code, applies migrations and reports each error to the agent. A security mistake, such as calling a server-only function from the browser, is a compile error. The agent reads the report and fixes its own mistakes before it tells you a feature is done. The same checks run on every feature you ask for next.
