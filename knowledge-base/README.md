# Optimal knowledge base

This folder is the UX knowledge base for Optimal. It is written for two readers: designers, and any AI agent (Claude, Codex or another) that builds features in this repo. Agents must read all of it before starting a ticket (see `AGENTS.md`).

Optimal is a fictional web app where one person sees all their biomarkers in one place, understands how each one is doing, follows trends over time, and gets an estimate of their biological age **from their biology alone**. It is a personal test project: the product, people and data are invented, and nothing in it is medical advice.

| File | Answers the question |
| --- | --- |
| [personas.md](personas.md) | Who are we designing for, and what do they need? |
| [object-model.md](object-model.md) | What are the things in the system, what states can they be in, and who can do what? |
| [biomarker-reference.md](biomarker-reference.md) | Which biomarkers exist, their units and ranges, and how biological age is estimated. |
| [information-architecture.md](information-architecture.md) | What pages exist and how do people move between them? |
| [accessibility.md](accessibility.md) | What accessibility rules does every screen meet? |
| [content-guidelines.md](content-guidelines.md) | How do we write labels, results, explanations and errors? |
| [privacy-and-data.md](privacy-and-data.md) | How do we treat health data: consent, sharing, edits and the audit trail? |

The design system (tokens and components) lives separately in [`/design-system`](../design-system/README.md).

## How this knowledge base changes

The knowledge base is the product of design review. When the designer reviews an agent's pull request and finds something the agent got wrong because a rule was missing or unclear, the fix goes **here**, not only in the code, so the next ticket comes out better. Each change is recorded in the ticket's `docs/tickets/<id>/review.md` and summarised below.

## Changelog

| Date | Change | Prompted by |
| --- | --- | --- |
| 2026-12-15 | First version (lab instrument product, "Benchline"). | Project set-up |
| 2026-12-16 | Product pivoted to Optimal, a personal biomarker app. All files rewritten; compliance.md replaced by privacy-and-data.md; biomarker-reference.md added. Biological age uses biomarkers only, never chronological age. | Designer decision |
