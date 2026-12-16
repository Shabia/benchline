# UX review: BL-1 Biomarker list with states, category filter and summary
Reviewed: 16 Dec 2026 by the building agent (ux-review checklist), before opening the PR
Result: 25 pass, 0 fail, 9 N/A (2 fails found on the first pass, both fixed)

| Area | Item | Result | Evidence or fix |
| --- | --- | --- | --- |
| Tokens | No arbitrary values | Pass | Only `aria-[current=...]` state variants in the diff |
| Tokens | No hex, rgb, hsl or inline style | Pass | None in `git diff pivot-optimal...HEAD -- src` |
| Tokens | No new CSS | Pass | None added |
| Components | Built from `@ds/components` | Pass | StatusBadge, Table, Card, EmptyState, Button |
| Components | No re-implementations | Pass | `Value` and `TrendText` are new app helpers with no DS equivalent; proposed for the DS in plan.md |
| Components | Gaps proposed | Pass | Trend, Value, Select, Link, Stat in plan.md |
| States | Every biomarker state, exact labels | Pass | All six shown; screenshot 01 |
| States | Loading, empty, no recent data | Pass | Suspense fallback; screenshot 03 (empty); screenshot 04 (No recent data, including never measured) |
| States | Error and stale sources | N/A | Mock data cannot fail; no stale sources on this page yet |
| States | Priority order | Pass | `sortByPriority`; screenshot 01 order matches object-model.md |
| States | Flow and diagram match | Pass | State derivation in `src/lib/biomarkers.ts` follows diagram.md step for step |
| Permissions | Actions via `permissions.ts` | N/A | No actions on this page; table added for later tickets |
| Permissions | Viewer rules | N/A | Viewer role arrives in a later ticket |
| Health and data | No date of birth or age | Pass | `Person` type has display name, sex and units only |
| Health and data | Value, unit and date together | Pass | Every row shows value with unit, and date with source |
| Health and data | Claims within limits | Pass | No diagnosis words; checked against "Words to avoid" |
| Health and data | Out-of-range copy | N/A | No explanatory copy on the list; that is BL-2 |
| Accessibility | A4 to A6 colour alone | Pass | StatusBadge icon and label; summary counts in text; screenshot 06 in greyscale |
| Accessibility | A7 to A14 keyboard and focus | Pass | Native links, selects, button; no `tabindex`; skip link; global focus ring. Checked in code, not by live tabbing |
| Accessibility | A15 to A19 structure | Pass | One h1; h2 "Summary" and hidden "Biomarker list"; table caption and row headers; `aria-current` on nav and selected count |
| Accessibility | A20 to A23 forms | Pass | Visible labels; filters apply on button press |
| Accessibility | A24 live regions | Pass | Result count is `role="status"` |
| Accessibility | A27 target size | Pass | Controls 40px; table links meet the spacing exception |
| Accessibility | A28 320px | Pass | Summary stacks, header wraps; table scrolls inside its container (allowed); screenshot 05 |
| Accessibility | A30 to A32 charts | N/A | No charts in BL-1 |
| Accessibility | A33 trends | Pass | Arrow is decorative; "Up 9%" plus "since 4 Jun 2026" in words |
| Accessibility | A34 units readable | Pass | `Value` gives screen readers "3.6 millimoles per litre" |
| Copy | British English, sentence case, no long dashes | Pass after fix | **Fail 1:** "1 biomarkers in Kidney". Now "1 biomarker in the Kidney category" |
| Copy | Exact terms and labels | Pass | Biomarker, result, source; exact state labels |
| Copy | Button labels | Pass | "Apply filters", "Clear filters" |
| Copy | Error pattern | N/A | No error messages |
| Copy | Dates | Pass after fix | **Fail 2:** trends showed "Up 9%" with the comparison date only for screen readers; content-guidelines.md says "Down 10% since 4 Jun 2026". The date is now visible |
| Audit | Events, reasons, edited marker | N/A | Read only page, no edited results in mock data |

## Fixed during review
1. Pluralisation and wording of the summary description when a category is selected.
2. Trend now shows "since <date>" visibly, not only to screen readers.

## Still open (for the designer)
1. **Trends on old data.** Ferritin shows "Up 24% since 10 Oct 2024", comparing two results a year apart, both older than the retest interval. Should trends be hidden for No recent data markers?
2. **Table at 320px.** State and trend are off screen until you scroll sideways. A stacked layout for phones (Sam's main device) needs a design-system decision.
3. Open questions 1 to 4 in plan.md (borderline for one-sided ranges, source on the list, one-sided optimal ranges, grouping by category).

## Knowledge-base gaps noticed
1. **Borderline for one-sided ranges** is undefined (see plan.md question 1). Highest priority, because it changes which state a person sees.
2. **Trend rules for stale data** are undefined.
3. **Mobile table pattern**: accessibility.md allows horizontal scroll, but personas say Sam mostly uses a phone. The two pull in different directions.
4. **Count wording**: content-guidelines.md has no rule for singular and plural in generated text.
