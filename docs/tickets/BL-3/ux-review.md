# UX review: BL-3 Biological age estimate from biomarkers only
Reviewed: 29 Dec 2026 by the building agent (ux-review checklist), before opening the PR
Result: 27 pass, 0 fail, 7 N/A (6 problems found on the first pass, all fixed)

| Area | Item | Result | Evidence or fix |
| --- | --- | --- | --- |
| Tokens | No arbitrary values | Pass | None in the new files |
| Tokens | No hex, rgb, hsl or inline style | Pass | Bars are SVG with token classes |
| Tokens | No new CSS | Pass | None added |
| Components | Built from `@ds/components` | Pass | Card, Table, EmptyState, StatusBadge, GlassPanel, HelixArt |
| Components | No re-implementations | Pass | ContributionBar has no design-system equivalent |
| Components | Gaps proposed | Pass | plan.md, Proposed design-system changes |
| States | Both estimate states | Pass | Screenshots 01 and 02. A unit test checks that no number exists below 7 inputs |
| States | Empty, old and missing data | Pass | Screenshot 02: never measured, older than 365 days, no estimates yet. The page is prerendered, so there is no loading state |
| States | Priority order | N/A | Drivers are largest first, as the ticket asks. Missing inputs come before used ones |
| States | Flow and diagram match | Pass | Both branches opened |
| Permissions | Actions via `permissions.ts` | N/A | Read only page |
| Permissions | Viewer rules | N/A | The viewer role arrives with sharing |
| Health and data | No date of birth or age | Pass | The function takes results and coefficients only |
| Health and data | Value, unit and date; ranges named | Pass | Inputs table |
| Health and data | Claims within limits | Pass | Range in the headline, "not a diagnosis" under it, limits in the method section |
| Health and data | Out-of-range copy | N/A | Shown as a state only; the biomarker page explains it |
| Accessibility | A4 to A6 colour alone | Pass | Screenshot 05: side of the line and words carry the direction |
| Accessibility | A7 to A14 keyboard and focus | Pass | Tabbed through the page: order follows it, every stop has a visible outline |
| Accessibility | A15 to A19 structure | Pass | One `h1`, no skipped levels, captions, row headers, `aria-current` in the navigation |
| Accessibility | A20 to A23 forms | N/A | No forms |
| Accessibility | A24 to A26 live regions and motion | N/A | Nothing updates by itself, no animation |
| Accessibility | A27 target size | Pass | Links on this page are at least 24px tall |
| Accessibility | A28 320px | Pass | Screenshots 03 and 04: no page overflow; only the inputs table scrolls sideways |
| Accessibility | A30 text summary | Pass | One sentence above the drivers and above the history |
| Accessibility | A31 data table | Pass | The bars sit inside the table with the same numbers |
| Accessibility | A32 and A33 not by colour, arrow and words | Pass | "Adds 1.2 years", "Down 1.3 years" |
| Accessibility | A34 units | Pass | Units spoken through `Value` |
| Accessibility | Automated check | Pass | axe: no violations on the two pages, at 1280px and 320px, or on the HbA1c page at 1280px. It could not judge contrast for some text over the glass and artwork |
| Copy | British English, sentence case, no long dashes | Pass | Searched the new files |
| Copy | Exact terms and labels | Pass | "Biological age estimate", exact state labels |
| Copy | Error pattern | Pass | "We need at least 7 of the 9 markers... You have 5. Add recent results for any 2 of these..." |
| Copy | Dates | Pass | "4 Dec 2026", "14 months ago (12 Oct 2025)" |
| Audit | Edited marked, original kept | Pass | `EditedMark` is in the inputs table. No current input is edited, so it does not show |
| Audit | Events and reasons | N/A | Nothing is recalculated by a person here; past estimates are mock data |

## Fixed during review
1. On small screens the artwork ran behind the date and made it hard to read. It now starts lower.
2. The history table scrolled sideways at 320px with nothing in it to focus, so keyboard users could not reach the end. It now has three columns and fits.
3. The drivers table also scrolled at 320px. It now fits.
4. Links in the tables were 20px tall. They are now 24px.
5. "HbA1c" would have become "hbA1c" in the middle of a sentence. The shared helper now leaves it alone.
6. The pale bars were too faint against white. They now have an outline.

## Still open (for the designer)
1. Open questions 1 to 4 in plan.md. The width of the range matters most.
2. At 320px the inputs table needs a sideways scroll, as in BL-1 and BL-2.
3. On the example page, a missing marker links to its normal page, which does have results.

## Knowledge-base gaps noticed
1. **Range**: what it means (one standard error here) and how wide a believable one is.
2. **Past estimates** when there is not enough data today: shown or hidden?
3. **Two time limits**: an input counts for 365 days, but glucose and HbA1c become "No recent data" after 180.
4. **Sex-specific coefficients**: the object model rules them out, the method usually has them.
5. **Reference population average**: needed to show drivers, but not defined. I used 50.
