# BL-2 Biomarker detail with trend, ranges and result history

**Project:** Optimal · **Linear:** PLA-3
**Priority:** High
**Depends on:** BL-1
**Status:** Backlog

## Goal
Help a person understand one biomarker fully: where their value sits, how it has changed, what it means and where each result came from.

## User stories
As **Leila**, I want to see my HbA1c over the last three years against its reference and optimal ranges, so that I can tell whether the changes I made are working.

As **Sam**, I want a plain explanation of what a marker measures and why it matters, so that I understand my result without searching the web.

As **Dr Nair** (viewer, later), I want to see every result with its source and whether it was edited, so that I can trust what I'm looking at.

## Acceptance criteria
1. `/biomarkers/[id]` shows a breadcrumb back to Biomarkers, the biomarker name as the `h1` (plain name plus short name), its `StatusBadge`, latest value with unit and date.
2. **Range visual**: the latest value plotted on the reference range and optimal range, with a text equivalent ("37 mmol/mol. Reference range 20 to 41. Optimal range 28 to 36."). Propose a RangeBar component; do not invent styles.
3. **Trend**: results over time with range bands, a one-sentence text summary, and a data table alternative (A30 to A32). Propose a TrendChart component.
4. **What this measures** and **why it matters**, from biomarker-reference.md, in plain words. Say whether it is an input to biological age, with a link to BL-3's page.
5. **All results** table: date, value with unit, state, source, and an "Edited" marker that reveals the original value and reason.
6. **Out-of-range copy** follows content-guidelines.md: calm, names the range, suggests a clinician once.
7. **No recent data**: a clear note with the date of the last result and the retest interval.
8. Results from a **stale or failed source** show their source state.
9. Unknown biomarker IDs show a not-found state with a link back to Biomarkers.

## Out of scope
- Editing results (later), adding results, sharing.

## Knowledge base
- [object-model.md](../../../knowledge-base/object-model.md): Measurement, edits, Source states
- [biomarker-reference.md](../../../knowledge-base/biomarker-reference.md): ranges, descriptions
- [information-architecture.md](../../../knowledge-base/information-architecture.md): Biomarker detail structure
- [accessibility.md](../../../knowledge-base/accessibility.md): A30 to A34
- [content-guidelines.md](../../../knowledge-base/content-guidelines.md): showing values, explanations, out-of-range results
- [privacy-and-data.md](../../../knowledge-base/privacy-and-data.md): edited values always marked
