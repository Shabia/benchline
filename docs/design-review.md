# How design review works

This is how Shabia (the reviewer) and Claude turn "this isn't working" into tickets, and tickets into solutions. It is a first version, and we will change it as we learn what works.

```mermaid
flowchart LR
  A[Shabia looks at the work<br/>and says what isn't working] --> B[Claude records it<br/>in Shabia's words]
  B --> C[Claude opens a ticket<br/>for each problem]
  C --> D[Later, Claude offers<br/>solution options]
  D --> E[Shabia says which will<br/>work and which won't]
  E --> F[Claude builds<br/>the chosen option]
  F --> A
```

## The steps

1. **Shabia reviews.** They look at the live site or a pull request and say what they don't like, in any order and any words. They don't need to suggest a fix.
2. **Claude records.** Nothing is fixed at this point.
3. **Claude opens tickets.** One problem per ticket, in the Linear backlog.
4. **Claude offers options.** This happens later, when Shabia asks for it. Each option says what would change and what the downside is.
5. **Shabia chooses.** They say which options will probably work and which won't. Claude writes the choice and the reasons on the ticket.
6. **Claude builds.** From here the normal ticket workflow in [AGENTS.md](../AGENTS.md) applies, and Shabia reviews the result.

## What a problem ticket contains

- **Problem:** what isn't working, with no solution in the title or the description.
- **What Shabia said:** their own words, quoted.
- **What Claude observed:** measurements and anything else Claude noticed, kept separate so Shabia can cross it out.
- **Knowledge base:** the rules a solution has to respect, or would need to change.
- **Solution options:** empty until step 4.

If Shabia suggests a solution while describing a problem, the ticket records it as an idea, not a decision. If a comment is too general to act on, Claude still opens the ticket and asks which parts Shabia means.

## First round: 29 December 2026

| Ticket | Linear | Problem |
| --- | --- | --- |
| BL-5 | PLA-6 | Large empty gap between the headline and the results on Biomarkers |
| BL-6 | PLA-7 | Visual design problems in the Biomarkers summary |
| BL-7 | PLA-8 | Opening a biomarker leaves the list, so checking several is slow |
| BL-8 | PLA-9 | Refine the UI kit once more of the app is built |
