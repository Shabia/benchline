# BL-3 user flow

```mermaid
flowchart TD
  Nav[Header: Biological age] --> Enough
  Detail[Biomarker detail<br/>View your biological age estimate] --> Enough{At least 7 of 9 inputs<br/>within 365 days?}
  Enough -- Yes --> Head[Estimate, range, date calculated,<br/>not a diagnosis]
  Head --> Drivers[What drove it<br/>largest first, adds or subtracts]
  Drivers --> Inputs[Results used<br/>value, date, state]
  Enough -- No --> None[Not enough data, no number<br/>which markers to add]
  None --> Missing[Inputs<br/>used, never measured or too old]
  Drivers -- Select a biomarker --> Marker[Biomarker detail]
  Inputs -- Select a biomarker --> Marker
  Missing -- Select a biomarker --> Marker
  Inputs --> Past{Any past estimates?}
  Missing --> Past
  Past -- Yes --> History[Change over time<br/>estimate, range, inputs used]
  Past -- No --> NoHistory[No estimates yet]
  History --> Method[How this is calculated<br/>can and cannot claim]
  NoHistory --> Method
```

## Branches that do not apply
- **Permission:** the page is read only, and Owner and Viewer may both view it (object-model.md, Permissions). The viewer banner arrives with the sharing ticket.
- **Offline and load errors:** the page is prerendered from mock data, so nothing can fail to load yet.

## Key paths
- **Leila:** reads the estimate and its range, sees which markers moved it most, opens HbA1c, comes back to compare with the last estimate.
- **Sam (phone):** has too few results, reads which markers are missing and asks for those tests next time.
