# Changelog

Each release of Elements CRM has a section here, newest first. A project created with `elements create -from=elementscode/crm` records the release it copied in its `UPSTREAM.md` file. To bring a later release into your copy, ask your AI agent what is new in Elements CRM. Your agent reads the entries after your release and makes the changes you choose.

## 1.0

The first release of Elements CRM.

- **Pipeline board.** Deals in six stages on a board, each stage with its deal count and total value. Dragging a deal to a stage saves the stage and adds a line to the deal's timeline. Tables: `deals`, `activities`.
- **Contacts and companies.** A searchable list of contacts and a list of companies, each with its deals, notes and follow-ups. The owner exports contacts as CSV. Tables: `contacts`, `companies`.
- **Deal timelines.** Notes, logged emails, calls and stage changes for each deal, in the order they happened. Table: `activities`, with a trigger that broadcasts each new row.
- **Follow-up tasks.** A follow-up on any contact or deal, and an email to each rep at 8am listing the tasks due that day. Table: `tasks`. Job: the morning task email.
- **Team dashboard.** The open pipeline, deals won this month, pipeline value by stage and open deals for each rep.
- **Team accounts.** An owner and reps. The owner invites a rep by email, and only the owner invites people or deletes records. Tables: `users`, `invites`.
- **Sample data.** One owner, two reps, five companies, ten contacts and fifteen deals, created by a migration.
