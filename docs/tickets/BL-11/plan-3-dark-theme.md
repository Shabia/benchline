# BL-11 plan, part 3: Midnight, the dark theme

**Ticket:** BL-11 (Linear PLA-12) · **Author:** agent
**Decision:** on 30 December 2026 Shabia chose Midnight from three dark options (Midnight, Deep sea and Ink).

## Goal
Optimal in light (Ribbon) and dark (Midnight), from one set of components.

## How it works
- Each of the 17 colours has a light value and a dark value under the same name in `tokens.json`. A component names a job, such as `bg-surface-raised`, and never a theme.
- Most jobs point to the same colour in both themes. The few that don't are listed in one place, `dark.jobs`.
- The app follows the device until the person uses the switch. After that it remembers their choice in that browser.

## Scope
1. Midnight in the tokens, and the colour check run on both sets of colours.
2. A Switch component from shadcn/ui, and "Dark theme" in the header of every page.
3. The design system page lists both values for each colour, and contrast in both themes.
4. A theme control in Storybook.
5. README: how to check a component in both themes.

## Out of scope
Layout problems (BL-5 to BL-7), and which theme the patient app or clinician view opens in.

## Knowledge-base rules

| Rule | How it is met |
| --- | --- |
| accessibility.md A1, A2 | The contrast table covers both themes, and a test fails if a pair is too low |
| A3 | Components only use tokens |
| A4 to A6 | States keep their icon and words. Checked in greyscale |
| A7 to A14 | The switch works with Tab and Space, and has a visible focus ring |
| A28 | The header still fits at 320px |
| privacy-and-data.md | Only "light" or "dark" is saved, in the person's own browser. It is not health data and changes no result, so there is no audit event |

## Proposed design-system changes (covered by Shabia's choice of Midnight)
- One new job, `art-outline`: the thin line around the artwork. In the light theme it is main green, as now. In Midnight it has to be dark.
- Switch, from shadcn/ui.

## Changes from the option Shabia saw
The colour check found two pairs in the drafts that were too alike, so two colours moved slightly:
- Amber text is paler, so it no longer matches the yellow in the artwork.
- The blue behind "In range" is stronger, so it no longer looks like the green behind "In optimal range".

## Proposed knowledge-base change (not made)
information-architecture.md should list the theme switch as part of the header.
