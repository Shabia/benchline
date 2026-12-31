# UX review: BL-11 part 2, shadcn/ui and Optimal components
Reviewed: 30 Dec 2026 by the building agent (ux-review checklist)
Result: 18 pass, 0 fail, 6 N/A

| Area | Item | Result | Evidence or fix |
| --- | --- | --- | --- |
| Tokens | No arbitrary values | Pass | One exception, in `ui/toast.tsx`: how messages stack and swipe, kept as shadcn/ui wrote it. It sets movement, not look |
| Tokens | No hard-coded colours or inline style | Pass | `npm run check:colours`: still 17 colours |
| Tokens | No new CSS | Pass | One rule removed |
| Components | Built from `@ds/components` | Pass | The State filter now uses Dropdown instead of its own styling |
| Components | No re-implementations | Pass | |
| Components | New components listed | Pass | Dropdown, TextBox, Badge |
| States | Exact labels and priority order | Pass | Unchanged |
| States | Empty, error, loading | Pass | On the design system page |
| States | Flow and diagram match | Pass | |
| Permissions | Actions, viewer rules | N/A | Unchanged |
| Health and data | Claims, values, dates | N/A | Unchanged |
| Accessibility | A1 to A6 | Pass | Same colours, icons and words |
| Accessibility | A7 to A14 keyboard and focus | Pass | Dialog: focus stays inside, Escape closes it, focus returns, clicking outside doesn't close it. Dropdown: opens with Enter, first letter jumps to an option. Messages: F6 moves to them |
| Accessibility | A15 to A19 structure | Pass | The page has three parts with headings in order |
| Accessibility | A20 to A23 fields | Pass | Visible labels, "(required)" in words, errors linked to their box |
| Accessibility | A24 to A26 live regions | Pass | Errors are announced at once and stay until dismissed |
| Accessibility | A27, A28 | Pass | Options are 40px tall. No page scrolls sideways at 320px |
| Accessibility | A30 to A34 charts | N/A | Moved, not changed |
| Accessibility | Automated check | Pass | axe: no violations on four pages at three widths, or with a dialog or messages open. See below for the open dropdown |
| Copy | British English, sentence case, no long dashes | Pass | |
| Copy | Exact terms | Pass | |
| Audit | Events | N/A | Read only |
| Audit | Edited values marked | N/A | Unchanged |
| Audit | Reasons required | N/A | The text boxes are examples |

## Fixed during review
1. Outlined buttons lost their edge.
2. Older messages appeared on top of the newest one.
3. A card with an action squeezed its title on mobile. The action now drops below it (noted in part 1).

## Still open (for the designer)
1. With the dropdown open, axe reports two things that come from Base UI, the library under shadcn/ui: the list sits outside the page's landmarks, and at 320px it has hidden focus markers. Keyboard use worked at both widths. It hasn't been tried with a screen reader.
2. The State filter now needs JavaScript. The list as a whole already did: without it, the page stays on "Loading biomarkers".
3. The charts and value pieces have no Storybook stories yet. They are all on the design system page.

## Knowledge-base gaps noticed
1. accessibility.md doesn't say how long a message stays on screen. Built as about five seconds, and errors until dismissed.
