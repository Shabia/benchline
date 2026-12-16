# BL-1 diagrams

## How a biomarker's state is derived

```mermaid
stateDiagram-v2
  direction TB
  state has_result <<choice>>
  state is_recent <<choice>>
  state in_ref <<choice>>
  state near_limit <<choice>>
  state in_opt <<choice>>
  [*] --> has_result
  has_result --> NoRecentData: never measured ("No results yet")
  has_result --> is_recent: has a result
  is_recent --> NoRecentData: older than retest interval
  is_recent --> in_ref: recent
  in_ref --> AboveRange: above reference range
  in_ref --> BelowRange: below reference range
  in_ref --> near_limit: inside reference range
  near_limit --> Borderline: within 10% of a limit
  near_limit --> in_opt: not near a limit
  in_opt --> InOptimalRange: inside optimal range
  in_opt --> InRange: outside optimal, or none defined
  NoRecentData: No recent data
  AboveRange: Above range
  BelowRange: Below range
  InOptimalRange: In optimal range
  InRange: In range
```

Display priority: **Above range, Below range, Borderline, No recent data, In range, In optimal range**.

## Entities this ticket reads

```mermaid
erDiagram
  PERSON ||--o{ MEASUREMENT : has
  BIOMARKER ||--o{ MEASUREMENT : "is measured by"
  SOURCE ||--o{ MEASUREMENT : provides
  PERSON {
    string displayName
    string sex "female | male | not_set"
  }
  BIOMARKER {
    string name
    string category
    string unit
    range referenceRange
    range optimalRange
    int retestIntervalDays
  }
  MEASUREMENT {
    float value
    datetime takenAt
  }
  SOURCE {
    string name
    string type
    string syncState
  }
```
