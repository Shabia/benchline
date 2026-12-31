# BL-11 plan, part 2: shadcn/ui in Optimal's look, and Optimal's own components

**Ticket:** BL-11 (Linear PLA-12) · **Branch:** `claude/project-thread-tqob8z` · **Author:** agent

This part goes before the dark theme, so that the dark options show the final components.

## What Shabia asked for (29 December 2026)
> I think we should just skin whatever's in [shadcn/ui], and then we have like our own components. So a section for our uniquely designed components that solves our own problems. That's [shadcn/ui] doesn't have.

## The two sections

| Section | Folder | Components |
| --- | --- | --- |
| **Standard components**, from shadcn/ui in our look | `design-system/components/ui/` for the parts, `standard/` for the finished components | Button, Card, Table, Dialog, Empty state, Toast. New: Dropdown, Text box |
| **Optimal components**, for problems shadcn/ui doesn't solve | `design-system/components/optimal/` | Status badge, Stepper, Glass panel, DNA artwork, Category drawings, Range bar, Trend chart, Contribution bar, Value, Trend text, Edited mark |

The range bar, charts and small value pieces move in from `src/components/`. This is part 4 of the first plan, done now.

## How the skin works
- The code comes from shadcn/ui's installer, in its default Base UI version, and is then ours to edit.
- shadcn/ui's 31 colour names are not added. Each component is changed to use our colour jobs, so BL-17's 17 colours and the colour check still hold.
- Look stays Optimal's: pill buttons, thin edges, our type. This part changes what the components are made of, not how the screens look.
- Our accessibility behaviour stays: table captions, a loading state on buttons, dialogs that return focus, errors announced at once.
- Screens keep importing from `@ds/components`.

## Scope
Both folders, the design system page split into the two sections, the State filter using the new Dropdown, README and tests.

**Out of scope:** the dark theme, removing Storybook, other shadcn/ui components, layout changes, new colours.

## Knowledge-base rules that apply
accessibility.md A7 to A14 (keyboard, focus, dialogs), A15 to A19 (structure, captions), A20 to A23 (field labels), A24 to A26 (messages), A27, A28 (target size, 320px), A30 to A34 (charts). content-guidelines.md for labels.

## User flow and diagram
See [user-flow-2-components.md](user-flow-2-components.md). No entity or state changes, so there is no new entity diagram.

## Design-system changes
Asked for by Shabia, as above. New components: Dropdown and Text box.

## Open questions
None that block the build.
