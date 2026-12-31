# BL-11 plan, part 1: the UI kit page

> **Changed by [BL-17](../BL-17/plan.md):** the page is now called "Design system" and lives at `/design-system`. **Order changed on 30 December 2026:** shadcn/ui components ([plan](plan-2-components.md)) and part 4 now come before the dark theme.

**Ticket:** BL-11 (Linear PLA-12) · **Branch:** `claude/project-thread-tqob8z` (the build environment fixes the name) · **Author:** agent

BL-11 is too big to review in one go, so it is built in parts. This is part 1.

| Part | What | Status |
| --- | --- | --- |
| 1 | A UI kit page in the app, showing the kit in the light theme (Ribbon) | This plan |
| 2 | Two or three dark directions for Shabia to choose from | Done: Shabia chose Midnight on 30 December 2026 |
| 3 | The chosen dark theme, the theme switch, and the page in both themes | [Plan](plan-3-dark-theme.md) |
| 4 | RangeBar, TrendChart and the other pieces in `src/components/` move into the kit | Can go before or after 2 and 3 |

## What Shabia asked for (29 December 2026)
> Okay, so I want a UI kit page like this.

The example is the UI kit page of another project of theirs: one long page with a large title, then colour swatches with plain names and uses, a contrast table, type, and each component shown live, two sections side by side. There is no code and no sidebar.

"Like this" is read as the same structure and plain wording, with Optimal's own components and look.

## Goal
One address, `/ui-kit`, where anyone can see every colour, type style and component Optimal is made of, without installing anything.

## Scope
- `/ui-kit`: colour, contrast, type, corners and shadows, then every component in `design-system/components/`, and the shared pieces in `src/components/`.
- It is built from the real tokens and components. Changing one changes this page.
- Contrast is worked out from the tokens each time the site is built, and a pair that falls short says "Too low".

## Out of scope
Parts 2 to 4 above. New components, tokens or changes to existing ones.

## How the page and Storybook relate

| | UI kit page | Storybook |
| --- | --- | --- |
| For | Seeing the whole kit at a glance, and sharing it | Working on one component: every state, its options and accessibility checks |
| Where | On the live site, at `/ui-kit` | On a computer, with `npm run storybook` |
| Shows | The same components | The same components |

Neither holds a copy of anything, so they can't disagree about how a component looks.

## Knowledge-base rules applied

| Rule | Source | How it shows up |
| --- | --- | --- |
| Header, footer and one `h1` on every page | information-architecture.md, Global layout; accessibility.md A15 | AppHeader, with no page marked as current |
| Contrast | accessibility.md A1, A2 | The contrast table |
| State never by colour alone | A4 to A6 | StatusBadge; the contrast result is a word |
| Charts have the same values in words | A30 to A34 | The sentence above each chart gives every value, with its unit and date |
| 320px, target size | A27, A28 | One column on mobile and tablet, two on desktop |
| Exact state labels, value with unit and date | content-guidelines.md | Examples use the app's own mock results |

## Components
All of `@ds/components`, and from the app: AppHeader, Value, TrendText, EditedMark, RangeBar, TrendChart, ContributionBar.

**New UI kit components:** none. The swatch and section layout only make sense on this page, so they stay with it.

## Data
Existing mock results only.

## Proposed design-system changes (not made)
1. **Fields.** The example page has a Fields section. Optimal has no field components: the State filter is styled inside its own screen. Select and Text area belong in the kit.
2. **Link.** The link style is repeated in several screens.
3. **Greys.** The eight `neutral` colours are not used by any screen or component, so the page leaves them out. They could be removed. The danger tint and the smallest corner aren't used either; the page shows them as "Not used yet".
4. **Card on mobile.** At 320px, a card with an action squeezes its title into a narrow column. The action should drop below the title.
5. **Text on glass.** On a flat patch of the darkest ribbon colour, text on a glass window would measure 4.2:1, and on a glass card 4.4:1. The minimum is 4.5:1. The blur mixes in lighter colours, so real text may well pass, but this needs measuring before the dark theme copies the same values.

## Proposed knowledge-base change (not made)
Add `/ui-kit` to the site map in information-architecture.md, and say whether the app links to it. For now it is opened by its address.

## Open questions for the designer
1. Should the app link to the page, for example from the footer?
