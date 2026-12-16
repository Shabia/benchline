# BL-1 user flow

```mermaid
flowchart TD
  Start([Person opens Optimal]) --> Root["/ redirects to /biomarkers"]
  Root --> List[Biomarkers page<br/>summary, filters, list sorted by attention]
  List --> Choice{What do they do?}
  Choice -- Click a state count --> FS["/biomarkers?state=above_range<br/>(keeps category)"]
  Choice -- Choose category or state, Apply filters --> FC["/biomarkers?category=lipids"]
  Choice -- Click a biomarker --> Detail[Biomarker detail, BL-2]
  FS --> Any{Any matches?}
  FC --> Any
  Any -- Yes --> Filtered[Filtered list with count] --> Choice
  Any -- No --> Empty[EmptyState<br/>No biomarkers match these filters] --> Clear[Clear filters] --> List
  List --> Old{Latest result older<br/>than retest interval?}
  Old -- Yes --> NoRecent[No recent data badge<br/>last value with its date]
  Old -- Never measured --> None[No results yet]
```

## Key paths
- **Leila (new results arrived):** opens the list, sees LDL and total cholesterol Above range first, reads "Up 9%" on LDL, opens it (BL-2).
- **Sam (focus):** chooses Category "Metabolic", sees glucose Borderline and HbA1c In optimal range, "Down 8%".
