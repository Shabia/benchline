# Benchline knowledge base

This folder is the UX knowledge base for Benchline. It is written for two readers: designers, and any AI agent that builds features in this repo. Agents must read all of it before starting a ticket (see `CLAUDE.md`).

Benchline is a fictional web app for lab teams who manage a fleet of instruments (sequencers and liquid handlers) and sample runs across several lab sites. It is a personal test project; the domain is realistic but the product, people and data are invented.

| File | Answers the question |
| --- | --- |
| [personas.md](personas.md) | Who are we designing for, and what do they need? |
| [object-model.md](object-model.md) | What are the things in the system, what states can they be in, and who can do what? |
| [information-architecture.md](information-architecture.md) | What pages exist and how do people move between them? |
| [accessibility.md](accessibility.md) | What accessibility rules does every screen meet? |
| [content-guidelines.md](content-guidelines.md) | How do we write labels, messages and errors? |
| [compliance.md](compliance.md) | What must be recorded, and how is it shown? |

The design system (tokens and components) lives separately in [`/design-system`](../design-system/README.md).

## How this knowledge base changes

The knowledge base is the product of design review. When the designer reviews an agent's pull request and finds something the agent got wrong because a rule was missing or unclear, the fix goes **here**, not only in the code. That way the next ticket comes out better. Each change is recorded in the ticket's `docs/tickets/<id>/review.md` and summarised below.

## Changelog

| Date | Change | Prompted by |
| --- | --- | --- |
| 2026-12-15 | First version of all six files. | Project set-up |
