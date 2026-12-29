# BL-3 plan: Biological age estimate from biomarkers only

**Ticket:** BL-3 (Linear PLA-4) · **Branch:** `claude/project-thread-224v8r`, on top of the BL-2 branch (PR 5, not merged yet). The build environment fixes the branch name, so it is not `bl-3-biological-age`. · **Author:** agent

## Goal
One page that gives a biological age estimate from blood markers alone, and explains it: how uncertain it is, what drove it, which results it used and how it has changed.

## Scope
- `/biological-age` with the five sections in information-architecture.md: estimate, drivers, inputs, change over time, method.
- The "Not enough data" state, with an example page to review it on (see Data).
- The calculation as a pure function in `src/lib/biological-age.ts`, with unit tests.
- "Biological age" in the header navigation, now that the page exists.
- The link from the biomarker detail page, left open by BL-2.

## Out of scope
Other methods, advice, risk scores, life expectancy, adding results. Redesigning the existing pages: a UX refinement round comes after this ticket.

## Knowledge-base rules applied

| Rule | Source | How it shows up |
| --- | --- | --- |
| Biomarker-only Klemera-Doubal, 9 inputs, hs-CRP log-transformed | biomarker-reference.md, Method | `estimateBiologicalAge()` |
| 7 of 9 inputs within 365 days, otherwise no number | biomarker-reference.md; object-model.md, Estimate states | The function returns no value at all, so the page cannot show one |
| Coefficients labelled as illustrative | biomarker-reference.md | Code comment and page copy |
| No date of birth or age | privacy-and-data.md principle 2; object-model.md, Person | Nothing asks for it, and the page never compares |
| Headline, note, "Not enough data" copy | content-guidelines.md | Used as written |
| Can and cannot claim, honest caveat | biomarker-reference.md | "How this is calculated" |
| Section order | information-architecture.md, Biological age structure | Same order |
| Past estimates kept | object-model.md | Change over time |
| Value, unit, date and state together | information-architecture.md, Principles | Inputs table |
| Edited values marked | privacy-and-data.md rule 2 | `EditedMark` in the inputs table |
| Drivers visual | accessibility.md A30 to A33 | Sentence, then a table with words ("Adds 1.2 years") and a bar; the side of the line also shows direction |
| Structure, 320px, targets | accessibility.md A15 to A19, A27, A28 | One `h1`, captions, row headers |

## Components
From `@ds/components`: Card, Table, EmptyState, StatusBadge, GlassPanel, HelixArt. From the app: AppHeader, Value, EditedMark.

**New, in `src/components/`:** ContributionBar, a bar either side of a centre line, built from existing tokens only (as RangeBar was in BL-2).

## Data
- `src/mocks/biological-age-model.ts`: illustrative q, k and s for each input, and the average age of the invented reference population (50). Drivers are measured from that average, never from the person's age.
- `src/mocks/estimates.ts`: when each estimate was calculated. The numbers come from the function and the results, so they cannot drift apart.
- `src/mocks/results.ts`: three earlier lab panels for the seven inputs that only had 2026 results, so change over time has something to show. Existing results keep their values.
- Leila has all 9 inputs, so `/biological-age/example-not-enough-data` shows the other state with fewer results. It is labelled as an example on the page and is not in the navigation.

## Tests
The repo has no test runner. `npm test` uses the one built into Node (22.18 or later), so there is no new dependency.

## Proposed design-system changes (not made)
1. **ContributionBar**: promote after review.
2. **StatusBadge**: add the two estimate states. The page uses plain text for now.
3. **Stat**, already on the proposed list: this headline is a good first use.
4. **Breadcrumb**, **Link** and **Value** are still open from BL-1 and BL-2.

## Proposed object-model changes (not made)
1. Say what "Not enough data" does to past estimates. I keep showing them, with their dates.
2. Say when an input counts as recent: the estimate uses 365 days, but glucose and HbA1c turn into "No recent data" after 180.

## Open questions for the designer
1. **How wide should the range be?** The knowledge base shows ranges about 5 or 6 years wide, so I chose illustrative spreads that give that. Published blood markers track age much more loosely, so a real range from these 9 would probably be a lot wider. Is a narrow range the right message for a sceptical Leila?
2. **What does the range mean?** The knowledge base does not say. I use one standard error either side.
3. **Sex.** Creatinine differs by sex, but object-model.md says sex is used only for reference ranges. I follow that, so everyone gets the same coefficients.
4. **Example page.** Is a separate address the right way to demo the "Not enough data" state?
