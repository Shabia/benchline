# BL-1 Biomarker list with states, category filter and summary

**Project:** Optimal · **Linear:** PLA-2
**Priority:** High (first ticket; other pages link from here)
**Status:** Ready for agent

## Goal
Let a person see every biomarker they track in one place, with the ones that need attention first, so they can tell at a glance how their results look and where to look closer.

## User stories
As **Leila**, who tracks a full blood panel once or twice a year, I want to see all my biomarkers with their latest value, state and trend, so that I can spot what changed since my last test.

As **Sam**, who watches a few markers after a prediabetes result, I want to filter to the category I care about, so that I am not overwhelmed by 18 numbers.

## Acceptance criteria
1. `/biomarkers` lists every biomarker in the catalogue with: name (links to its detail page), category, latest result with unit, state, trend since the previous result, and the date of the latest result.
2. State uses `StatusBadge` with the exact labels from the object model: Above range, Below range, Borderline, No recent data, In range, In optimal range.
3. Default order follows display priority (Above range, Below range, Borderline, No recent data, In range, In optimal range), then name.
4. A **summary** above the list shows a count for each state. Each count links to the list filtered by that state.
5. A **category filter** (All categories, or one category) and a **state filter**, both kept in the URL (`?category=lipids&state=above_range`) and combinable. Result count shown; Clear filters available.
6. **Trend** compares the latest two results: arrow **and** words ("Up 8%", "Down 3%", "Stable"). No "better" or "worse".
7. Biomarkers with **No recent data** still show their last value, clearly dated ("Last result 14 months ago").
8. Biomarkers never measured show "No results yet" in place of a value.
9. An `EmptyState` with Clear filters appears when filters match nothing.
10. `/` redirects to `/biomarkers` until the Overview exists. Global footer shows the disclaimer from content-guidelines.md.
11. Mock data: one person (no date of birth), the 18 catalogue biomarkers from biomarker-reference.md, at least 2 results for most, covering every state.
12. Meets accessibility.md, including A4 to A6 (no state by colour alone) and A33 (trend by arrow and words).

## Out of scope
- Biomarker detail page (BL-2), biological age (BL-3).
- Adding or editing results, sources, sharing, the viewer role.
- Charts.

## Knowledge base
- [personas.md](../../../knowledge-base/personas.md)
- [object-model.md](../../../knowledge-base/object-model.md): Biomarker state rules, display priority, trend
- [biomarker-reference.md](../../../knowledge-base/biomarker-reference.md): catalogue, units, ranges
- [information-architecture.md](../../../knowledge-base/information-architecture.md): Biomarkers page structure, URL filters, footer
- [accessibility.md](../../../knowledge-base/accessibility.md): A4 to A6, A15 to A19, A28, A33, A34
- [content-guidelines.md](../../../knowledge-base/content-guidelines.md): state labels, showing values, words to avoid, empty states
