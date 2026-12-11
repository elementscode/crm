![Elements CRM: the pipeline board with a column per stage, each with its deal count and total value, and deal cards showing company, value, close date and owning rep.](https://elements.dev/demos/01a0f399-f3bb-7c53-af59-10b9fa312a32/poster?v=d2083e8029b6)

# Elements CRM

Elements CRM is an open source CRM for a sales team, with contacts, companies, a deal pipeline and follow-up tasks. Use the CRM as it is, or ask an AI agent such as Claude Code for each change your business needs.

The app's code is open source and MIT licensed. You pay for the Elements tooling, and a free trial gets you started.

## What Elements CRM does

- **Pipeline board.** Drag a deal from one stage to the next. Each stage shows its deal count and total value, and everyone on the team sees the deal move.
- **Contacts and companies.** Search contacts by name, email, phone or company, and export the list as CSV.
- **Deal timelines.** Each deal keeps its notes, logged emails and stage changes in the order they happened.
- **Follow-up tasks.** Add a follow-up from any contact or deal. Each morning at 8am, each rep gets an email of the tasks due that day.
- **Team dashboard.** Open pipeline, deals won this month, pipeline value by stage and open deals for each rep.
- **Team accounts.** The owner invites reps by email. Only the owner can invite people or delete records.

## Run Elements CRM

The [Elements CRM page](https://elements.dev/apps/crm) has one command that installs Elements, creates your own copy of the CRM and starts it. Need help? Write to hello@elements.dev.

## Change it

Open your copy in your agent and ask for a change in plain words. For example:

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
