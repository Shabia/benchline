# Benchline

> **Personal test project by Shabia.** Benchline is a fictional product I made up to try out an AI-native product design workflow. It is not affiliated with any company, uses mock data only, and has no backend.

## What I'm testing

Can AI agents do the build work of product design, end to end, while I act as the UX quality gate?

The idea: I write a ticket in **Linear**. An agent picks it up, reads the UX knowledge base and design system in this repo, plans the work, builds the feature from existing components, reviews its own work, and opens a pull request. I review the PR. Where the agent got something wrong, I fix the **rules** in the knowledge base rather than only the code, so the next ticket comes out better.

```mermaid
flowchart LR
  A[Ticket in Linear] --> B[Agent reads ticket,<br/>knowledge base and<br/>design system]
  B --> C[Plan, user flow<br/>and state diagram]
  C --> D[Build with existing<br/>components only]
  D --> E[Agent runs ux-review<br/>skill and fixes issues]
  E --> F[Pull request with<br/>screenshots, linked<br/>to Linear]
  F --> G[I review as the<br/>UX quality gate]
  G -->|update rules| H[Knowledge base]
  H --> B
```

The agents do the work; my job is to set the rules, review and decide.

## The product

Benchline is a web app for lab teams managing a fleet of lab instruments (sequencers and liquid handlers) and sample runs across several lab sites: things with states, roles and permissions, sites that go offline, and an audit trail.

## What's in the repo

| Path | What it is |
| --- | --- |
| [`knowledge-base/`](knowledge-base/README.md) | Personas, object model, information architecture, accessibility, content and compliance rules. |
| [`design-system/`](design-system/README.md) | Tokens (single source of truth for Tailwind) and components with Storybook stories. |
| [`CLAUDE.md`](CLAUDE.md) | The rules any agent working in this repo must follow. |
| [`.claude/skills/ux-review`](.claude/skills/ux-review/SKILL.md) | The self-review checklist agents run before opening a PR. |
| [`docs/tickets/`](docs/tickets/README.md) | One folder per ticket: plan, diagrams, review notes. |

Tickets, plans and PRs will be linked here as they are run.

## Run it locally

```sh
npm install
npm run dev        # app at http://localhost:3000
npm run storybook  # design system at http://localhost:6006
```
