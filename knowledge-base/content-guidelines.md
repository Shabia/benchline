# Content guidelines

## Voice and tone
- **Calm, clear, specific.** People read their results alone, sometimes anxious. Write like a knowledgeable friend who is careful with words: state facts, explain them, never alarm.
- **Not a clinician.** Optimal explains; it never diagnoses, prescribes or predicts disease. When a result is outside the reference range, suggest talking to a clinician, once, without drama.
- **British English** spelling and conventions (haemoglobin, colour, organise).
- **Plain words first, the technical term second:** "Glycated haemoglobin (HbA1c) shows your average blood sugar over about 3 months."
- **No long dashes.** Use a full stop, comma, colon or brackets instead.

## Capitalisation and punctuation
- **Sentence case everywhere:** page titles, buttons, headings, table headers.
- No full stop on labels, buttons, headings or single-sentence toasts.
- Numerals for all numbers. One decimal place for biological age; units' usual precision for results.

## The product name
- The product is **Optimal**. Write it as a proper noun: "Optimal shows...", "Welcome to Optimal".
- Because "optimal" is also a state, the state label is always **In optimal range**, never "Optimal" on its own. In running text, say "in your optimal range", not "optimal".

## Naming things
Use these terms exactly. Do not introduce synonyms.

| Use | Do not use |
| --- | --- |
| Biomarker (or marker in running text) | Metric, indicator, test |
| Result | Reading, score, data point |
| Reference range | Normal range |
| Optimal range | Target, goal |
| Source | Integration, feed |
| Biological age estimate | Real age, true age, body age |
| Viewer | Follower, user (for someone you share with) |

State labels come from `object-model.md` and are always written exactly: **In optimal range, In range, Borderline, Above range, Below range, No recent data**. Source states: **Up to date, Stale, Needs reconnecting**.

## Words to avoid
| Avoid | Why | Use instead |
| --- | --- | --- |
| Abnormal, bad, dangerous, alarming, critical | Alarming and judgemental | Above range, Below range |
| Good, healthy, perfect | Implies a diagnosis | In optimal range, In range |
| "Your body is X years old" | Overclaims | "Your biomarkers look most like those of a typical X-year-old" |
| Normal | Ambiguous | In range |
| Risk, disease, diagnosis (about the person) | Out of scope | Talk to a clinician |

## Showing values
- Always value, unit and date together: "37 mmol/mol on 3 Dec 2026".
- Ranges: "Reference range 20 to 41 mmol/mol. Optimal range 28 to 36."
- Trends: arrow plus words: "Down 10% since 4 Jun 2026".
- Old data: "Last result 14 months ago (12 Oct 2025)".

## Explanations
Every biomarker has:
1. **What it measures** (one sentence).
2. **Why it matters** (one sentence, no disease prediction).
3. **What can move it** in general terms (optional, never personal advice).

## Buttons and links
- Verb plus object: "Add results", "Reconnect source", "Revoke access", "Clear filters".
- Never "OK", "Submit", "Yes" or "Confirm" on their own.
- Links describe their destination: "View HbA1c", "See how this is calculated".

## Dates and times
- Dates: `3 Dec 2026`. Date and time: `3 Dec 2026, 08:15`, in the person's local time.
- Relative times for recency: "Today", "3 days ago", "2 months ago", with the absolute date available.

## Messages

### Error message pattern
**What happened. Why (if known). What to do next.**

| Situation | Write |
| --- | --- |
| Source failed | "We couldn't import results from Home blood pressure cuff. The connection expired. Reconnect it to bring in new readings." |
| Not enough data for biological age | "We need at least 7 of the 9 markers to estimate your biological age. You have 5. Add results for albumin and RDW to complete it." |
| Unknown failure | "Your results couldn't be saved because of an unexpected error. Nothing was changed. Try again." |

Never: "Something went wrong", "Invalid input", or blame.

### Out-of-range results
"Your LDL cholesterol is above the reference range (3.6 mmol/L; range up to 3.0). One result on its own doesn't tell the whole story. If you're unsure what it means for you, talk to a clinician."

### Empty states
"No biomarkers match these filters. Try another category or clear the state filter."

### Biological age
- Headline: "Your biological age estimate is 48.6 (range 46 to 51)."
- Always followed by: "Estimated from 9 blood markers. For interest, not a diagnosis."
- Never compare it with the person's age: Optimal doesn't know it.

### Disclaimer
Footer on every page: "Optimal is a design demo with synthetic data. It is not medical advice."
