# BL-3 diagrams

## Estimate states

```mermaid
stateDiagram-v2
  [*] --> NotEnoughData
  NotEnoughData --> EstimateAvailable: 7 of 9 inputs within 365 days
  EstimateAvailable --> EstimateAvailable: input added or edited, new estimate kept beside the old ones
  EstimateAvailable --> NotEnoughData: inputs pass 365 days and fewer than 7 remain
  NotEnoughData: Not enough data (no number, missing inputs listed)
  EstimateAvailable: Estimate available (value, range, drivers)
```

## Entities this ticket reads

```mermaid
erDiagram
  PERSON ||--o{ BIO_AGE_ESTIMATE : has
  BIOMARKER ||--o{ MEASUREMENT : "is measured by"
  BIO_AGE_ESTIMATE }o--o{ MEASUREMENT : "uses as inputs"
  BIOMARKER ||--o| INPUT_COEFFICIENTS : "has, if an input"
  BIO_AGE_ESTIMATE {
    string id
    datetime calculatedAt
    string method "kdm_biomarker_only"
    string state "available | insufficient_data"
    float value "only when available"
    range interval "only when available"
    list drivers "only when available"
    list inputsUsed
    list inputsMissing
  }
  INPUT_COEFFICIENTS {
    float q "illustrative"
    float k "illustrative"
    float s "illustrative"
    bool log "hs-CRP only"
  }
```

No entity holds a date of birth or an age.
