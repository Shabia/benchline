# UX review: BL-17 three greens, and rules that keep the design system concise
Reviewed: 29 Dec 2026 by the building agent (ux-review checklist)
Result: 17 pass, 0 fail, 7 N/A

| Area | Item | Result | Evidence or fix |
| --- | --- | --- | --- |
| Tokens | No arbitrary values | Pass | None added |
| Tokens | No hard-coded colours or inline style | Pass | `npm run check:colours`. Swatches are SVG fills read from `tokens.json` |
| Tokens | No new CSS | Pass | None added |
| Components | Built from `@ds/components` | Pass | Same components as before, with fewer colour names |
| Components | No re-implementations | Pass | None |
| Components | Gaps proposed | N/A | None found |
| States | Every state, exact labels | Pass | Labels and icons unchanged |
| States | Loading, empty, error | Pass | Empty state and error message on the design system page |
| States | Sorting and priority | N/A | Unchanged |
| States | Flow and diagram match | Pass | Each branch of the colour check has a test |
| Permissions | Actions, viewer rules | N/A | Unchanged |
| Health and data | Age, values and dates, claims, out-of-range copy | N/A | Unchanged |
| Accessibility | A1 to A3 contrast | Pass | Lowest text pair 5.1:1. Main green on glass is 4.6:1 at worst, worked out for a flat patch of the darkest ribbon |
| Accessibility | A4 to A6 colour alone | Pass | "No recent data" and "Stale" now share a grey. Their words differ, and they never describe the same thing |
| Accessibility | A7 to A14 keyboard and focus | Pass | Focus ring unchanged, 5.7:1 at worst |
| Accessibility | A15 to A19 structure | Pass | Colour names are headings under their group |
| Accessibility | A20 to A23 forms | N/A | Unchanged |
| Accessibility | A24 to A26 live regions | N/A | Unchanged |
| Accessibility | A27, A28 | Pass | No page scrolls sideways at 320px |
| Accessibility | A30 to A34 charts | Pass | Bands keep their lines and labels |
| Accessibility | Automated check | Pass | axe: no violations on four pages at 1280px, 768px and 320px |
| Copy | British English, sentence case, no long dashes | Pass | New text checked |
| Copy | Exact terms | Pass | Unchanged |
| Audit | Events and edited values | N/A | Read only |

## Fixed during review
1. Tailwind ignores a colour name that doesn't exist, so a removed name would fail silently. The check now catches that.
2. "Behind those two states" made no sense away from the other swatch. Each one now names its states.

## Still open (for the designer)
1. One divider colour means table and card lines are stronger than before.
2. The empty part of the range bar is cream on white, so it is faint. It was faint before too.
3. Storybook was type checked but not opened.

## Knowledge-base gaps noticed
1. accessibility.md doesn't say how to measure text on glass.
