# BL-1 plan: Biomarker list with states, category filter and summary

**Ticket:** BL-1 (Linear PLA-2) · **Branch:** `bl-1-biomarker-list` (based on `pivot-optimal`, PR 2, which is not merged yet) · **Author:** agent

## Goal
One page that answers "how do my results look, and what needs a closer look?" for Leila (full panel, wants change since last test) and Sam (a few markers, wants focus).

## Scope
- `/biomarkers` page; `/` redirects to it.
- Global layout: skip link, header ("Optimal", navigation with Biomarkers only, person's name), footer disclaimer.
- Summary counts per state, category and state filters in the URL, biomarker table, empty state.
- State and trend derived from mock results by pure functions in `src/lib/biomarkers.ts`.
- Mock data in `src/mocks/`: one person (no date of birth), 18 catalogue biomarkers, results covering every state, two sources.
- `src/lib/permissions.ts` with the owner and viewer table (nothing gated on this page yet).

## Out of scope
Biomarker detail (BL-2), biological age (BL-3), adding or editing results, charts, sharing and the viewer role, the Overview page.

## Knowledge-base rules applied

| Rule | Source | How it shows up |
| --- | --- | --- |
| State rules and exact labels | object-model.md, Biomarker state | `deriveState()`; StatusBadge labels |
| Borderline beats optimal and in range; no recent data beats everything | object-model.md | Order of checks in `deriveState()` |
| Display priority | object-model.md | Default sort and summary order |
| Trend: up, down, stable under 3%, never "better" or "worse" | object-model.md, Trend | "↑ Up 8%", "↓ Down 3%", "Stable" |
| Catalogue, units, ranges (female ranges for this person) | biomarker-reference.md | Mock catalogue |
| No date of birth or age | privacy-and-data.md, object-model.md Person | Person has display name and sex only |
| Filters in the URL, values never travel alone | information-architecture.md | `?category=&state=`; value, unit, date together |
| Footer disclaimer | information-architecture.md, content-guidelines.md | On every page |
| No state by colour alone | accessibility.md A4 to A6 | StatusBadge, counts in text |
| Trend by arrow and words | accessibility.md A33 | Arrow is decorative, words carry meaning |
| Units readable | accessibility.md A34 | Visible "mmol/L", screen readers hear "millimoles per litre" |
| Structure | accessibility.md A11, A15 to A19 | Skip link, one h1, caption, row headers, `aria-current` |
| Filters change on button press | accessibility.md A7 (WCAG 3.2.2) | "Apply filters" button |
| Old data labelled | content-guidelines.md, Showing values | "Last result 14 months ago" |
| Words to avoid | content-guidelines.md | No "abnormal", "good", "normal" |

## Components
StatusBadge, Table, Card, EmptyState, Button. No new components.

## Data
- `src/mocks/clock.ts`: fixed demo "now", 15 Dec 2026.
- `src/mocks/person.ts`: Leila Haddad, sex female, SI units.
- `src/mocks/biomarkers.ts`: the 18-marker catalogue from biomarker-reference.md.
- `src/mocks/results.ts`: latest panel 3 Dec 2026, previous 4 Jun 2026, home blood pressure monthly, ferritin last measured Oct 2025, ALT never measured.
- Expected states: 2 Above range, 1 Below range, 1 Borderline, 2 No recent data, 5 In range, 7 In optimal range.

## Proposed design-system changes (not built)
1. **Trend** component (arrow icon plus words), or export the arrow icons. The design system's icons are internal, so the arrow is a text glyph for now.
2. **Value** component: value, unit and spoken unit together (A34). Built once in the app as a helper, a good candidate to promote.
3. Still open from before: **Select**, **Link**, **Stat**.

## Open questions for the designer
1. **Borderline for one-sided ranges.** The rule is "within 10% of the range width". Ranges like LDL "up to 3.0" have no width. I used 10% of the limit (so LDL 2.7 to 3.0 is Borderline). Add this to the object model?
2. **Source on the list.** The IA lists source; the ticket doesn't. I show it as small text under the date. Keep?
3. **Optimal ranges that are one-sided** (HDL "from 1.4") make "In optimal range" easy to reach. Fine for the demo?
4. **Grouping by category** instead of one list sorted by attention? I kept one list, as the IA says attention first.
