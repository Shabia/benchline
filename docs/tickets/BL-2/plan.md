# BL-2 plan: Biomarker detail with trend, ranges and result history

**Ticket:** BL-2 (Linear PLA-3) · **Branch:** `claude/project-thread-2l7tst` (from `main`; the build environment fixes the branch name, so it is not `bl-2-biomarker-detail`) · **Author:** agent

## Goal
One page that answers four questions about one biomarker: where does my result sit, how has it changed, what does it mean, and where did each result come from?

## Scope
- `/biomarkers/[id]` for every biomarker in the catalogue, and a not-found page for any other ID.
- Breadcrumb, `h1` (plain name plus short name), state, latest value with unit and date.
- Range visual with a text equivalent.
- Trend chart with range bands, a one-sentence summary and a link to the results table.
- What this measures, why it matters, and whether it feeds biological age.
- All results table with state, source, source state and the "Edited" marker.
- Mock data to show the states: longer history, one edited result, one failed source and one stale source.
- The "Edited" marker on the Biomarkers list too, because the edited result is also a latest result (privacy-and-data.md, UI rule 2).

## Out of scope
Editing or adding results, sharing, the viewer role and its banner, reconnecting a source, the biological age page (BL-3).

## Knowledge-base rules applied

| Rule | Source | How it shows up |
| --- | --- | --- |
| Section order | information-architecture.md, Biomarker detail structure | Range, trend, explanation, all results |
| State rules, labels, priority | object-model.md | `deriveState()` from BL-1, unchanged in behaviour |
| Trend never says better or worse | object-model.md, Trend | "fell from 42 to 34", no judgement |
| Source states and labels | object-model.md, Source | StatusBadge "Stale" and "Needs reconnecting" next to the source name |
| Old data never shown as current | object-model.md; privacy-and-data.md rule 6 | "Last result 14 months ago" and the retest interval |
| Edited values always marked, original one click away | privacy-and-data.md rule 2 | "Edited" opens the original value, reason, who and when |
| Value, unit and date together | content-guidelines.md | Header, range text, table, chart labels |
| Out-of-range copy | content-guidelines.md | Names the range, suggests a clinician once |
| Source failed copy | content-guidelines.md, Error pattern | What happened, why, what next |
| Not a diagnosis, no advice | biomarker-reference.md, content-guidelines.md | "Why it matters" is general and never about the person |
| Charts | accessibility.md A30 to A34 | Text summary, table one click away, bands labelled in text, out-of-range points are diamonds, units spoken |
| Structure | accessibility.md A15 to A19 | One `h1`, `nav` breadcrumb, `aria-current`, table caption and row headers |
| 320px | accessibility.md A28 | Charts scale to the container, text does not shrink |

## Components
From `@ds/components`: StatusBadge, Card, Table, EmptyState, GlassPanel, HelixArt, CategoryIcon.
From the app: AppHeader, TrendText, Value.

**New, in `src/components/`:** RangeBar, TrendChart and EditedMark. The ticket asks for the first two as proposals. They are built in the app from existing tokens only, as `Value` was in BL-1, so they can be judged on a real page. `design-system/` does not change in this PR.

## Data
- `results.ts`: HbA1c, glucose, LDL and vitamin D go back to Dec 2023 (Leila's three-year story). Existing results keep their values, so the list page keeps its states and trends.
- LDL on 3 Dec 2026 is an edited result: 36 corrected to 3.6, the example in privacy-and-data.md.
- `sources.ts`: the blood pressure cuff becomes Needs reconnecting. Ferritin comes from a new Stale source.
- `explanations.ts`: one "why it matters" sentence per biomarker (see open question 1).

## Proposed design-system changes (not made)
1. **RangeBar**: promote after review.
2. **TrendChart**: promote after review.
3. **EditedMark**: the "Edited" disclosure, needed anywhere a value appears.
4. **Breadcrumb**: built from links here.
5. **Callout**: a short notice inside a page (no recent data, failed source). Plain text with a StatusBadge for now.
6. Still open: **Link**, **Value**, **Select**.

## Proposed object-model changes (not made)
1. **State of a past result.** The object model derives state from the latest result only, but the table needs one for every result. I compare each value with today's ranges and leave out "No recent data", which describes the biomarker and not one result.
2. **Who edited.** Measurement has `editedAt` and `editReason` but no editor. Only the owner can edit, so the owner is shown.

## Open questions for the designer
1. **"Why it matters" copy.** The ticket points to biomarker-reference.md, which has no descriptions. I wrote 18 sentences. Please review them; they should then move into the knowledge base.
2. **Link to biological age.** The ticket asks for a link to BL-3's page, which does not exist yet, and information-architecture.md says to show only pages that exist. The page says the biomarker is an input, without a link. BL-3 adds it.
3. **Borderline for one-sided ranges** is still the BL-1 assumption (10% of the limit). Here it decides the state of past LDL results from 2.7 to 3.0 mmol/L.
4. **Copy for Borderline, In range and In optimal range.** The guidelines only cover out-of-range results. I wrote one plain sentence for each.
5. **Reconnecting.** The copy says to reconnect the source, but no page does that yet.
