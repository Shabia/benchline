# UX review: BL-2 Biomarker detail with trend, ranges and result history
Reviewed: 29 Dec 2026 by the building agent (ux-review checklist), before opening the PR
Result: 28 pass, 0 fail, 6 N/A (5 problems found on the first pass, all fixed)

| Area | Item | Result | Evidence or fix |
| --- | --- | --- | --- |
| Tokens | No arbitrary values | Pass | Only `aria-[current]` and the `[&::-webkit-details-marker]` reset already used in BL-1 |
| Tokens | No hex, rgb, hsl or inline style | Pass | Charts are SVG with token classes; positions are SVG attributes |
| Tokens | No new CSS | Pass | None added |
| Components | Built from `@ds/components` | Pass | StatusBadge, Card, Table, EmptyState, GlassPanel, HelixArt |
| Components | No re-implementations | Pass | RangeBar, TrendChart and EditedMark have no design-system equivalent |
| Components | Gaps proposed | Pass | plan.md, Proposed design-system changes |
| States | Every biomarker state, exact labels | Pass | Screenshots 01 to 07 |
| States | Empty, error, stale, no recent data, not found | Pass | Screenshots 04, 05, 06, 08. Pages are prerendered, so there is no loading state |
| States | Priority order | N/A | One biomarker per page; results are newest first |
| States | Flow and diagram match | Pass | Every branch of user-flow.md was opened |
| Permissions | Actions via `permissions.ts` | N/A | Read only page |
| Permissions | Viewer rules | N/A | The viewer role arrives with sharing |
| Health and data | No date of birth or age | Pass | None added |
| Health and data | Value, unit and date; ranges named | Pass | Header, range text, chart, table |
| Health and data | Claims within limits | Pass | The 18 "Why it matters" sentences are general; the designer still needs to review them |
| Health and data | Out-of-range copy | Pass | Clinician suggested once; screenshots 02 and 03 |
| Accessibility | A4 to A6 colour alone | Pass | Screenshot 10: badges, diamonds and band labels all readable in greyscale |
| Accessibility | A7 to A14 keyboard and focus | Pass | Tabbed through LDL: order follows the page, every stop has a visible outline |
| Accessibility | A15 to A19 structure | Pass | One `h1`, breadcrumb `nav`, caption, row headers, `aria-current` |
| Accessibility | A20 to A23 forms | N/A | No forms |
| Accessibility | A24 to A26 live regions and motion | N/A | Nothing updates by itself, no animation |
| Accessibility | A27 target size | Pass | "Edited" is at least 24px tall |
| Accessibility | A28 320px | Pass | All 18 pages checked: no page overflow, no clipped or overlapping chart text; the table scrolls in its container |
| Accessibility | A30 text summary | Pass | One sentence above every chart, plus the latest state |
| Accessibility | A31 data table | Pass | All results holds the same values and dates, linked below the chart |
| Accessibility | A32 not by colour | Pass | Bands labelled in text, solid and dashed edges, diamonds outside the range |
| Accessibility | A33 and A34 trends and units | Pass | "Down 8%"; screen readers hear "34 millimoles per mole" |
| Accessibility | Automated check | Pass | axe: no violations on 7 pages. It could not judge contrast over the glass and artwork; those are existing token pairs |
| Copy | British English, sentence case, no long dashes | Pass | Searched the diff |
| Copy | Exact terms and labels | Pass | "Results" where the guideline example says "readings" (see gaps) |
| Copy | Error pattern | Pass | Failed source: what happened, why, what next |
| Copy | Dates | Pass | "3 Dec 2026", "14 months ago (12 Oct 2025)" |
| Audit | Edited marked, original kept | Pass | Header, table, chart label and the Biomarkers list; screenshots 02 and 11 |
| Audit | Events and reasons | N/A | Nothing is edited here; the edited result is mock data |

## Fixed during review
1. Chart values sat on a range line and were hard to read. They now move below the point when that happens.
2. The original value read "36.0". It now shows as recorded, "36".
3. The explanation card stretched to the height of the chart and left a large blank area.
4. Unknown IDs answered with a success status. They now return a real 404.
5. The artwork's cut end showed beside the narrow not-found panel. The panel now matches the other pages.

## Still open (for the designer)
1. Open questions 1 to 5 in plan.md.
2. At 320px, State and Source need a sideways scroll in the results table. This is the same open point as BL-1.
3. For No recent data, the table can still say "In optimal range" beside an old result (ferritin). A note under the table explains it. Is that clear enough?
4. Ferritin still shows "Up 24%" between two old results, as raised in BL-1.

## Knowledge-base gaps noticed
1. **Descriptions**: biomarker-reference.md has no "what it measures" or "why it matters" text.
2. **State of a past result** is undefined.
3. **Borderline for one-sided ranges** is still undefined.
4. **Copy** for Borderline, In range and In optimal range is missing.
5. **"Readings"** appears in the failed source example, but the naming table says to use "Result".
