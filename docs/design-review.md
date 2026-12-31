# How design review works

This is how Shabia (the reviewer) and Claude turn "this isn't working" into tickets, and tickets into solutions. It is a first version, and we will change it as we learn what works.

```mermaid
flowchart LR
  A[Shabia looks at the work<br/>and says what isn't working] --> B[Claude records it<br/>in Shabia's words]
  B --> C[Claude opens a ticket<br/>for each problem]
  C --> D[Shabia moves a ticket to Todo<br/>and Claude offers options]
  D --> E[Shabia says which will<br/>work and which won't]
  E --> F[Claude builds<br/>the chosen option]
  F --> A
```

## The steps

1. **Shabia reviews.** They look at the app on their own computer, or the live site, and say what they don't like, in any order and any words. They don't need to suggest a fix.
2. **Claude records.** Nothing is fixed at this point.
3. **Claude opens tickets.** One problem per ticket, in the Linear backlog, with a tag for the kind of problem.
4. **Claude offers options.** This happens later, when Shabia moves the ticket to Todo or asks for it in chat. Each option says what would change and what the downside is.
5. **Shabia chooses.** They say which options will probably work and which won't. Claude writes the choice and the reasons on the ticket.
6. **Claude builds.** From here the normal ticket workflow in [AGENTS.md](../AGENTS.md) applies, and Shabia reviews the result.

## What a problem ticket contains

- **Problem:** what isn't working, with no solution in the title or the description.
- **What Shabia said:** their own words, quoted.
- **What Claude observed:** measurements and anything else Claude noticed, kept separate so Shabia can cross it out.
- **Knowledge base:** the rules a solution has to respect, or would need to change.
- **Solution options:** empty until step 4.

If Shabia suggests a solution while describing a problem, the ticket records it as an idea, not a decision. If a comment is too general to act on, Claude still opens the ticket and asks which parts Shabia means.

## Tags

Each problem ticket gets the tag that fits best. These definitions are Claude's suggestion, and Shabia can change them.

| Tag | Use it when | Example |
| --- | --- | --- |
| UI | One screen looks wrong: spacing, alignment, colour or hierarchy. | The gap above the results is too big. |
| UI kit | A shared component or token is wrong, so the fix applies everywhere. | Every button is too heavy. |
| UX | It works, but it's awkward or confusing to use: flow, navigation or wording. | You have to leave the list to check a biomarker. |
| Product | We may not be building the right thing: who it's for, what it should do, what's missing. | People want to compare two biomarkers and can't. |
| Engineering | It's broken, slow, inaccurate or hard to maintain. | A filter shows the wrong results. |

If two tags seem to fit, ask what has to change. If it's how one screen looks, use UI. If it's how people move through the app, use UX. If it's what the app does at all, use Product.

## First round: 29 December 2026

| Ticket | Linear | Tag | Problem |
| --- | --- | --- | --- |
| BL-5 | PLA-6 | UI | Large empty gap between the headline and the results on Biomarkers |
| BL-6 | PLA-7 | UI | Visual design problems in the Biomarkers summary |
| BL-7 | PLA-8 | UX | Opening a biomarker leaves the list, so checking several is slow |
| BL-8 | PLA-9 | UI kit | Refine the UI kit once more of the app is built (replaced by [BL-11](tickets/BL-11/ticket.md)) |
| BL-9 | PLA-10 | Engineering | The biological age estimate has no real data behind it |
| BL-10 | PLA-11 | UX | The biological age page doesn't make clear where its numbers come from |

## Second round: 29 December 2026

This round reviewed the UI kit page.

| Ticket | Linear | Tag | Problem |
| --- | --- | --- | --- |
| BL-17 | PLA-18 | UI kit | The UI kit has too many near-identical greens and no baseline guidelines |
