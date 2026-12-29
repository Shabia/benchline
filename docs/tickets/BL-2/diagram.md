# BL-2 diagrams

## Entities this ticket reads

```mermaid
erDiagram
  PERSON ||--o{ MEASUREMENT : has
  BIOMARKER ||--o{ MEASUREMENT : "is measured by"
  SOURCE ||--o{ MEASUREMENT : provides
  BIOMARKER {
    string name
    string shortName
    range referenceRange
    range optimalRange
    int retestIntervalDays
    string description
    bool usedInBiologicalAge
  }
  MEASUREMENT {
    float value
    datetime takenAt
    float originalValue "only when edited"
    datetime editedAt "only when edited"
    string editReason "only when edited"
  }
  SOURCE {
    string name
    string syncState "synced | stale | failed"
    datetime lastSyncedAt
  }
```

## Source state shown beside a result

```mermaid
stateDiagram-v2
  [*] --> UpToDate
  UpToDate --> Stale: no new data within the expected interval
  UpToDate --> NeedsReconnecting: last import failed
  Stale --> UpToDate: new data arrives
  NeedsReconnecting --> UpToDate: owner reconnects
  UpToDate: Up to date (no badge, to keep the table quiet)
  Stale: Stale (badge and date of last import)
  NeedsReconnecting: Needs reconnecting (badge and message)
```

The page only reads these states. Biomarker state is derived as in the [BL-1 diagram](../BL-1/diagram.md). A past result uses the same range checks, without "No recent data".
