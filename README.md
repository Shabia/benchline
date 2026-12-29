# Optimal

> **Personal test project by Shabia.** Optimal is a fictional product I made up to try out an AI-native product design workflow. It is not affiliated with any company, uses synthetic data only, has no backend, and is not medical advice.

## What I'm testing

How far can AI agents go on real product design work, while I steer?

The idea: I write a ticket in **Linear**. An agent picks it up, reads the UX knowledge base and design system in this repo, plans the work, builds the feature from the UI kit, adding new reusable components to it where needed, reviews its own work, and opens a pull request. The agents do the work.

**My role** is orchestrator, product manager and UX quality gate. I set the problem and the rules, review every PR, and decide what gets merged. Where an agent gets something wrong, I fix the **rules** in the knowledge base rather than only the code, so the next ticket comes out better.

I'm checking the agent's work against three bars:

| Bar | What I look for |
| --- | --- |
| **Product design** | Does it understand the users and the domain? Does it cover the states, roles and edge cases that matter (offline sites, failed checks, permissions)? |
| **Problem solving** | Does it make sensible decisions where the ticket is silent, and flag the ones it shouldn't make on its own? |
| **UI craft** | Is the interface clear, consistent, accessible and well written, using the design system properly? |

Each ticket's `review.md` records how the agent did against these bars and what I changed as a result.

```mermaid
flowchart LR
  A[Ticket in Linear] --> B[Agent reads ticket,<br/>knowledge base and<br/>design system]
  B --> C[Plan, user flow<br/>and state diagram]
  C --> D[Build from the UI kit,<br/>adding reusable<br/>components to it]
  D --> E[Agent runs ux-review<br/>skill and fixes issues]
  E --> F[Pull request with<br/>screenshots, linked<br/>to Linear]
  F --> G[I review as PM and<br/>UX quality gate]
  G -->|update rules| H[Knowledge base]
  H --> B
```

## The product

**Optimal**: optimal range, optimal age, optimal biology. A web app where one person sees all their biomarkers in one place, understands how each one is doing, follows trends over time, and gets a biological age estimate calculated **from their biomarkers alone**, with no chronological age or date of birth. It is designed to grow into biomarker mapping and a DNA tool.

## What's in the repo

| Path | What it is |
| --- | --- |
| [`knowledge-base/`](knowledge-base/README.md) | Personas, object model, information architecture, accessibility, content and compliance rules. |
| [`design-system/`](design-system/README.md) | Tokens (single source of truth for Tailwind) and components with Storybook stories. |
| [`AGENTS.md`](AGENTS.md) | The rules any agent (Claude Code, Codex or other) must follow. [`CLAUDE.md`](CLAUDE.md) imports it. |
| [`.claude/skills/ux-review`](.claude/skills/ux-review/SKILL.md) | The self-review checklist agents run before opening a PR. |
| [`docs/tickets/`](docs/tickets/README.md) | One folder per ticket: plan, diagrams, review notes. |
| [`docs/process-journey.md`](docs/process-journey.md) | How the process evolved: what changed, why, what worked and what didn't. |

Tickets, plans and PRs will be linked here as they are run.

## Run it locally

```sh
npm install
npm run dev        # app at http://localhost:3000
npm run storybook  # design system at http://localhost:6006
npm test           # biological age calculation (Node 22.18 or later)
```
