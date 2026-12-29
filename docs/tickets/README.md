# Tickets

Tickets live in Linear (team Playground). The markdown copy in `<id>/ticket.md` is what agents read when Linear is not connected; the workflow is the same either way.

| Ticket | Linear | Title | Status | Plan | PR |
| --- | --- | --- | --- | --- | --- |
| [BL-1](BL-1/ticket.md) | PLA-2 | Biomarker list with states, category filter and summary | Ready for agent | | |
| [BL-2](BL-2/ticket.md) | PLA-3 | Biomarker detail with trend, ranges and result history | In review | [Plan](BL-2/plan.md) | [#5](https://github.com/Shabia/benchline/pull/5) |
| [BL-3](BL-3/ticket.md) | PLA-4 | Biological age estimate from biomarkers only | In review | [Plan](BL-3/plan.md) | [#7](https://github.com/Shabia/benchline/pull/7) |

The first run of the workflow (BL-1 on the earlier lab instrument version of the product) is kept as a closed, unmerged pull request for reference.

Each folder collects, over the ticket's life:

| File | Written by | When |
| --- | --- | --- |
| `ticket.md` | Designer (PM) | Before work starts |
| `plan.md`, `user-flow.md`, `diagram.md` | Agent | Before building |
| `ux-review.md` | Agent (ux-review checklist) | Before opening the PR |
| `screenshots/` | Agent | Before opening the PR |
| `review.md` | Designer | After reviewing the PR |
