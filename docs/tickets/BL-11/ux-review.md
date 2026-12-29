# UX review: BL-11 part 1, the UI kit page
Reviewed: 29 Dec 2026 by the building agent (ux-review checklist), before opening the PR
Result: 23 pass, 0 fail, 5 N/A (6 problems found on the first pass, all fixed)

| Area | Item | Result | Evidence or fix |
| --- | --- | --- | --- |
| Tokens | No arbitrary values | Pass | None in the new files |
| Tokens | No hard-coded colours or inline style | Pass | Swatches are SVG fills read from `tokens.json` |
| Tokens | No new CSS | Pass | None added |
| Components | Built from `@ds/components` | Pass | Every kit component is on the page |
| Components | No re-implementations | Pass | Swatch and section layout are only for this page |
| Components | Gaps proposed | Pass | plan.md, Proposed design-system changes |
| States | Every biomarker and source state, exact labels, priority order | Pass | States section |
| States | Loading, empty, error | Pass | Shown as examples. The page is built ahead of time, so it has none of its own |
| States | Flow and diagram match | Pass | Dialog and toast paths opened |
| Permissions | Actions and viewer rules | N/A | The buttons are examples and do nothing |
| Health and data | No date of birth or age | Pass | None |
| Health and data | Value, unit and date; ranges named | Pass | Table, range bar and trend chart use the demo results |
| Health and data | Claims within limits | Pass | The estimate example has its range and "not a diagnosis" |
| Health and data | Out-of-range copy | N/A | Shown as a state only |
| Accessibility | A1 to A3 contrast | Pass | 14 uses measured, lowest 5.3:1 for text. Text on glass is not measured, see below |
| Accessibility | A4 to A6 colour alone | Pass | Icons and words on every state; "Too low" is written out |
| Accessibility | A7 to A14 keyboard and focus | Pass | Dialog opens with Enter, closes with Escape and returns focus. Dismissing a message moves focus to the button that brings it back |
| Accessibility | A15 to A19 structure | Pass | One `h1`, no skipped levels, captions, row headers |
| Accessibility | A20 to A23 forms | N/A | No forms |
| Accessibility | A24 to A26 live regions and motion | N/A | Nothing updates by itself |
| Accessibility | A27 target size | Pass | Links are at least 24px tall |
| Accessibility | A28 320px | Pass | Screenshot 03: the page doesn't scroll sideways, only the example table does |
| Accessibility | A30 to A34 charts | Pass | The sentence above each chart gives its values, units and dates |
| Accessibility | Automated check | Pass | axe: no violations at 1280px, 768px or 320px. It could not judge the contrast of some text |
| Copy | British English, sentence case, no long dashes | Pass | Searched the new files |
| Copy | Exact terms, buttons, errors, dates | Pass | Examples reuse existing copy |
| Audit | Events, reasons, no edits to audit data | N/A | Read only page |
| Audit | Edited values marked, original kept | Pass | Results and trends section |

## Fixed during review
1. The contrast table scrolled sideways at 320px with nothing in it to focus. It now has three columns and fits.
2. The example table had the same problem. Its names are now links, as in the app.
3. Links in that table were under 24px tall.
4. Bringing back a dismissed message lost the keyboard position.
5. Contrast values wrapped on mobile. They now read "4.5:1".
6. Two colours and two corner sizes had the wrong use written under them. Each was checked against the code.

## Still open (for the designer)
1. The app doesn't link to the page yet.
2. Items 1 to 5 under Proposed design-system changes in plan.md. Card on mobile and text on glass matter most.

## Knowledge-base gaps noticed
1. information-architecture.md has no place for pages about the product itself, such as this one.
2. accessibility.md doesn't say how to measure text on glass.
