# Tickets

Tickets live in Linear (team Playground). The markdown copy in `<id>/ticket.md` is what agents read when Linear is not connected; the workflow is the same either way.

To start a ticket, Shabia moves it to Todo in Linear. The rules for picking it up and for the order are in [AGENTS.md](../../AGENTS.md#how-tickets-are-picked-up).

| Ticket | Linear | Title | Status | Plan | PR |
| --- | --- | --- | --- | --- | --- |
| [BL-1](BL-1/ticket.md) | PLA-2 | Biomarker list with states, category filter and summary | Ready for agent | | |
| [BL-2](BL-2/ticket.md) | PLA-3 | Biomarker detail with trend, ranges and result history | In review | [Plan](BL-2/plan.md) | [#5](https://github.com/Shabia/benchline/pull/5) |
| [BL-3](BL-3/ticket.md) | PLA-4 | Biological age estimate from biomarkers only | In review | [Plan](BL-3/plan.md) | [#7](https://github.com/Shabia/benchline/pull/7) |
| [BL-11](BL-11/ticket.md) | PLA-12 | Create the UI kit with light and dark themes | In progress, components and dark theme in review | [Plan](BL-11/plan.md) | [#12](https://github.com/Shabia/benchline/pull/12) |
| BL-17 | PLA-18 | Three greens, and rules that keep the design system concise | Done | [Plan](BL-17/plan.md) | [#12](https://github.com/Shabia/benchline/pull/12) |
| [BL-12](BL-12/ticket.md) | PLA-13 | Clinician view with a patient profile | Backlog | | |
| [BL-13](BL-13/ticket.md) | PLA-14 | Patient app: tell an AI agent what's going on | Backlog | | |
| [BL-14](BL-14/ticket.md) | PLA-15 | Pathways: follow an issue from first report to next step | Backlog | | |

BL-4 to BL-10 and the ticket text for BL-17 are in Linear only. BL-5 to BL-10 are listed in [How design review works](../design-review.md).

The first run of the workflow (BL-1 on the earlier lab instrument version of the product) is kept as a closed, unmerged pull request for reference.

Each folder collects, over the ticket's life:

| File | Written by | When |
| --- | --- | --- |
| `ticket.md` | Designer (PM) | Before work starts |
| `plan.md`, `user-flow.md`, `diagram.md` | Agent | Before building |
| `ux-review.md` | Agent (ux-review checklist) | Before opening the PR |
| `screenshots/` | Agent | Before opening the PR |
| `review.md` | Designer | After reviewing the PR |
