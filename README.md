![Elements CRM: the pipeline board with a column per stage, each with its deal count and total value, and deal cards showing company, value, close date and owning rep.](.github/elements-crm.png)

# Elements CRM

Elements CRM is an open source CRM for a sales team, with contacts, companies, a deal pipeline and follow-up tasks. Use the CRM as it is, or ask an AI agent such as Claude Code for each change your business needs.

**[Run Elements CRM](https://elements.dev/apps/crm).** The Elements CRM page has one command that installs Elements, creates your own copy of the CRM and starts it.

The app's code is open source and MIT licensed. You pay for the Elements tooling, and a free trial gets you started. Need help? Write to hello@elements.dev.

## What Elements CRM does

- **Pipeline board.** Drag a deal from one stage to the next. Each stage shows its deal count and total value, and everyone on the team sees the deal move.
- **Contacts and companies.** Search contacts by name, email, phone or company, and export the list as CSV.
- **Deal timelines.** Each deal keeps its notes, logged emails and stage changes in the order they happened.
- **Follow-up tasks.** Add a follow-up from any contact or deal. Each morning at 8am, each rep gets an email of the tasks due that day.
- **Team dashboard.** Open pipeline, deals won this month, pipeline value by stage and open deals for each rep.
- **Team accounts.** The owner invites reps by email. Only the owner can invite people or delete records.

## Change it

Open your copy in your agent and ask for a change in plain words. For example:

```text
Add a quote to each deal, with line items and a total. Let a rep download the quote as a PDF.
```

You can also point your agent at the repository of another Elements app and ask for one of its features in your CRM. The combined app uses one database.

## Built with Elements

You continue building the CRM with your own AI agent and the Elements tooling.

Elements is a build server, full stack framework, Postgres database and deployment, engineered as one system. Elements CRM is built with these parts of Elements:

- **Sign-in and sessions.** Owner and rep accounts, and the invite link that signs a new rep in.
- **Live tables.** Deals, contacts, companies and tasks update on every open screen when one person changes them.
- **Jobs and cron.** A scheduled job sends each rep the morning email of the tasks due that day.
- **Email.** Invites to new reps and the morning task email.
- **RPC functions.** The browser calls server functions directly, such as the function that moves a deal to a new stage.
- **Migrations.** SQL files define the tables and the sample data, and the build applies each file.

The build server checks the agent's work as the agent builds: it type checks the server and browser code, applies migrations and reports each error to the agent. A security mistake, such as calling a server-only function from the browser, is a compile error. The agent reads the report and fixes its own mistakes before it tells you a feature is done. The same checks run on every feature you ask for next.
