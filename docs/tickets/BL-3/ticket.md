# BL-3 Biological age estimate from biomarkers only

**Project:** Optimal · **Linear:** PLA-4
**Priority:** High
**Depends on:** BL-1, BL-2
**Status:** Backlog

## Goal
Give a person a biological age estimate that comes **only from their biology**, never from their birthday, and make it explainable: what drove it, how confident it is, what is missing and how it has changed.

## User stories
As **Leila**, I want a biological age estimate calculated only from my blood markers, with the markers that pushed it up or down, so that I know what to focus on and can trust it is not just my age dressed up.

As **Sam**, I want to know what I would need to test to get an estimate, so that I can ask for the right tests next time.

## Acceptance criteria
1. `/biological-age` shows the latest estimate to one decimal place, its uncertainty range ("range 46 to 51"), the date calculated, and "Estimated from 9 blood markers. For interest, not a diagnosis."
2. The calculation uses the **biomarker-only Klemera-Doubal method** in biomarker-reference.md, with the 9 inputs listed there and **illustrative coefficients** in `src/mocks/`, labelled as illustrative in code and UI.
3. **No chronological age**: no date of birth or age is asked for, stored or used, and the page never compares the estimate with an age.
4. **What drove it**: each input's contribution in years (adds or subtracts), largest first, as text and a simple visual, each linking to its biomarker (BL-2).
5. **Inputs**: which results were used (value, unit, date) and which are missing or older than 365 days.
6. **Not enough data**: with fewer than 7 of 9 inputs, no number is shown; the page explains which markers to add (content-guidelines.md pattern).
7. **Change over time**: previous estimates with dates, as a list or table at minimum.
8. **How this is calculated**: a short plain-language explanation of the method and the "can and cannot claim" limits, plus the honest caveat that the method is calibrated on how markers change with age across a population.
9. The calculation is a pure, unit-tested function in `src/lib/`, so its behaviour can be checked independently of the UI.

## Out of scope
- Other methods, personal advice, risk scores, life expectancy.
- Adding results to fill missing inputs (later ticket); link to the biomarker instead.

## Knowledge base
- [biomarker-reference.md](../../../knowledge-base/biomarker-reference.md): method, inputs, minimum data, what it can and cannot claim
- [object-model.md](../../../knowledge-base/object-model.md): Biological age estimate and its states
- [personas.md](../../../knowledge-base/personas.md): Leila's scepticism of age-based numbers
- [content-guidelines.md](../../../knowledge-base/content-guidelines.md): biological age copy, words to avoid
- [privacy-and-data.md](../../../knowledge-base/privacy-and-data.md): no date of birth or age
- [accessibility.md](../../../knowledge-base/accessibility.md): A30 to A33 for the drivers visual
