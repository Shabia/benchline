# Proposal: pivot from lab instruments to a personal biomarker app

**Status:** proposal, waiting for Shabia's review. Nothing has been built or deleted.
**Why:** a personal biomarker and biological age app is a better long-term portfolio piece, and it can grow into biomarker mapping and a DNA tool later.

## 1. The product in one line
A web app where a person sees all their biomarkers in one place, understands how each one is doing, follows trends over time, and gets an estimate of their biological age.

It is about **one person and their own data**, not patients or a clinic. All data is synthetic. It is a design demo, not medical advice, and the app says so.

## 2. Name
"Benchline" was about a lab bench, so it no longer fits. Options (none checked for trademarks yet):

| Name | Why |
| --- | --- |
| **Markerline** (recommended) | Biomarkers over time; keeps the "-line" continuity with the repo history |
| Vitalmap | Points at the future biomarker mapping feature |
| Agewise | Leads with biological age |

The repo can be renamed on GitHub without losing history or the PR.

## 3. What stays exactly the same
The workflow is the point of the demo, and it is domain-neutral:
- Knowledge base, design system, agent rules, plan first, ux-review skill, PR, designer review, knowledge-base changelog.
- Next.js, Tailwind tokens, Storybook, mock data only.
- Ticket folders in `docs/tickets/`, Linear as the source.

## 4. Knowledge base: what changes

| File | Change |
| --- | --- |
| personas.md | **Rewrite.** (1) A health-curious person tracking longevity markers from yearly blood tests and a wearable. (2) A person managing one condition (for example prediabetes) who needs a few markers watched closely. (3) Secondary: a coach or clinician the person chooses to share with, read only. |
| object-model.md | **Rewrite** (see section 5). |
| information-architecture.md | **Rewrite**: Overview, Biomarkers, Biomarker detail, Biological age, Results (history and imports), Sharing. |
| accessibility.md | **Keep**, add chart rules: every chart has a text summary and a data table alternative; ranges never shown by colour alone. |
| content-guidelines.md | **Update**: calm, non-alarming, no diagnosis ("outside the reference range", never "abnormal" or "dangerous"), always name the range and the unit, suggest talking to a clinician for out-of-range results, plain-language explanations. |
| compliance.md | **Becomes privacy-and-data.md**: health data is sensitive, so consent for sharing, every share and edit logged (who, when, why), export and delete, manual edits never overwrite the original value. |
| **biomarker-reference.md** | **New**: the biomarker catalogue the app uses (name, category, unit, reference ranges by sex and age, optimal range where one is commonly cited, plain description), with sources. Synthetic but plausible. |

## 5. Data model (draft)

```mermaid
erDiagram
  PERSON ||--o{ MEASUREMENT : has
  BIOMARKER ||--o{ MEASUREMENT : "is measured by"
  SOURCE ||--o{ MEASUREMENT : provides
  PERSON ||--o{ SOURCE : connects
  BIOMARKER }o--|| CATEGORY : "belongs to"
  PERSON ||--o{ BIO_AGE_ESTIMATE : has
  BIO_AGE_ESTIMATE }o--o{ MEASUREMENT : "uses inputs"
  PERSON ||--o{ SHARE : grants
  PERSON ||--o{ AUDIT_EVENT : "is subject of"
```

| Entity | Key fields |
| --- | --- |
| Person | name, date of birth, sex (for reference ranges), units preference |
| Biomarker (catalogue) | name, category (metabolic, lipids, inflammation, blood count, liver, kidney, hormones, vitamins), unit, reference range, optimal range, description |
| Measurement | biomarker, value, unit, taken at, source, original value if edited |
| Source | lab report, wearable or manual entry; sync state |
| Biological age estimate | value, method, date, inputs used, inputs missing |
| Share | who, access level (read only), granted at, expires at |
| Audit event | who, when, what, why |

### Biomarker states (shown with StatusBadge, never colour alone)

| State | Meaning | Reuses token colours from |
| --- | --- | --- |
| Optimal | Inside the optimal range | success (green) |
| In range | Inside the reference range, outside optimal | idle (neutral) |
| Borderline | Within 10% of a reference limit | calibration (amber) |
| Out of range, with High or Low | Outside the reference range | error (red) |
| No recent data | Last result older than its retest interval, or never measured | offline (purple grey) |

### Source sync states
Synced, Stale (no new data in its expected interval), Failed (needs reconnecting). This keeps the "things that go offline" problem from the original brief.

### Biological age
Based on a published blood-based method (for example PhenoAge, Levine 2018, which uses chronological age and nine blood markers: albumin, creatinine, glucose, CRP, lymphocyte %, MCV, RDW, alkaline phosphatase and white cell count). The app shows the estimate, the gap to chronological age, the inputs used and missing, and how it changed over time, with a clear "estimate, not a diagnosis" note. The calculation runs on mock data only.

## 6. Design system: what carries over
- **Tokens:** all carry over. The five status colour sets map cleanly onto the five biomarker states (table above); only the names change.
- **Components:** all eight carry over. StatusBadge gets the new states plus a High or Low direction. Table, Card, EmptyState, Dialog, Toast and Stepper are unchanged.
- **New components to propose** (the agent should propose these, not invent them):
  - **RangeBar**: a value plotted on its reference and optimal range, with a text equivalent.
  - **TrendChart**: a value over time with range bands, plus a data table alternative.
  - **Stat**: a headline number (biological age, counts).
  - **Select** and **Link** (already proposed in the BL-1 review).

## 7. Tickets (rewritten)

| Ticket | Title | Shape of problem |
| --- | --- | --- |
| BL-1 | **Biomarker overview**: every biomarker with its latest value, state and trend, a category filter, and a summary count by state | List with states and filters, exceptions first |
| BL-2 | **Biomarker detail**: trend over time against ranges, what it means, every result with its source, edits shown with the original value | Detail, history, audit |
| BL-3 | **Biological age**: estimate, gap to actual age, inputs used and missing, change over time, how it is calculated | Derived insight, explanation, missing data |

Later: **Add results** (a multi-step import: upload or enter, match to biomarkers, review out-of-range values, confirm), **Sharing** (consent and audit), **Biomarker mapping**, **DNA tool**.

## 8. What happens to the instrument work
- **PR 1 (instrument list):** suggest closing it without merging. It stays visible as a record of the first run of the workflow.
- **The knowledge-base rewrite** goes through the same workflow: one PR you review.
- **Interview note:** the instrument app deliberately mirrored the interviewer's product shape (fleet, states, roles, offline sites, audit). The biomarker app keeps most of those parallels (states, sources that go stale, consent-based sharing, audit trail), so the story still works.

## 9. Order of work after approval
1. Rename the repo and product, rewrite the knowledge base, add AGENTS.md, rename status tokens and StatusBadge states. One PR.
2. Rewrite BL-1 to BL-3 in `docs/tickets/` (and you update PLA-2 to PLA-4 in Linear).
3. Run the new BL-1 through the full workflow.
4. Final README.
