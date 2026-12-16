# BL-1 user flow

```mermaid
flowchart TD
  Start([User opens Benchline]) --> Root["/ redirects to /instruments"]
  Root --> List[Instruments page<br/>summary, filters, table sorted by priority]
  List --> Offline{Any site offline?}
  Offline -- Yes --> Msg[Show site offline message<br/>with last synced time] --> Scan
  Offline -- No --> Scan[Scan health summary]
  Scan --> Choice{What does the user do?}
  Choice -- Click a state count --> FState["/instruments?state=error<br/>(keeps site filter)"]
  Choice -- Choose site or state, Apply filters --> FSite["/instruments?site=basel&state=idle"]
  Choice -- Click instrument name --> Detail[Instrument detail, BL-2]
  Choice -- Start sample run --> Run[Run flow, BL-3]
  FState --> Results{Any matches?}
  FSite --> Results
  Results -- Yes --> Filtered[Filtered table<br/>with result count] --> Choice
  Results -- No --> Empty[EmptyState<br/>No instruments match these filters] --> Clear[Clear filters] --> List
```

## Key paths
- **Tom (morning check):** opens the page, sees Error and Offline first, reads the Boston offline message, clicks "1 Error" to focus, opens the instrument (BL-2).
- **Amara (find a free instrument):** filters Site to Cambridge and State to Idle, picks an instrument with no calibration warning, starts a run (BL-3).
