# BL-2 user flow

```mermaid
flowchart TD
  List[Biomarkers list] -- Select a biomarker --> Known{Is the ID in<br/>the catalogue?}
  Url([Shared or typed link]) --> Known
  Known -- No --> NotFound[Biomarker not found<br/>link back to Biomarkers] --> List
  Known -- Yes --> Any{Any results?}
  Any -- No --> Never[No recent data, No results yet<br/>ranges and explanation still shown]
  Any -- Yes --> Recent{Within the<br/>retest interval?}
  Recent -- No --> Old[No recent data<br/>date of last result and retest interval]
  Recent -- Yes --> Range[Result on its ranges,<br/>one plain sentence]
  Range -- Above or below range --> Calm[Names the range,<br/>suggests a clinician once]
  Range --> Trend[Trend with summary sentence]
  Calm --> Trend
  Old --> Trend
  Trend -- See all results in a table --> Table[All results table]
  Trend --> Explain[What this measures,<br/>why it matters]
  Never --> Explain
  Explain --> Table
  Table -- Edited --> Original[Original value, reason,<br/>who and when]
  Table --> Source{Source state}
  Source -- Stale --> Stale[Stale badge and date<br/>of the last import]
  Source -- Needs reconnecting --> Failed[Badge and what happened,<br/>why, what next]
  Table -- Breadcrumb --> List
```

## Branches that do not apply
- **Permission:** the page is read only, and Owner and Viewer may both view it (object-model.md, Permissions). The viewer banner arrives with the sharing ticket.
- **Offline and load errors:** pages are prerendered from mock data, so nothing can fail to load yet. A failed source is the error state this ticket covers.

## Key paths
- **Leila:** opens HbA1c, reads "fell from 42 to 34 mmol/mol", sees it is in optimal range.
- **Sam (phone):** opens fasting glucose, reads the Borderline sentence, then what the marker measures.
- **Dr Nair (later):** opens LDL, sees "Edited", opens the original value and reason.
