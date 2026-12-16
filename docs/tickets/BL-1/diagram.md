# BL-1 diagrams

## Instrument state as displayed on the list

The list shows an instrument's *effective* state: if its site is offline, it is Offline regardless of its last reported state.

```mermaid
stateDiagram-v2
  direction LR
  state site_check <<choice>>
  [*] --> site_check
  site_check --> Offline: site offline
  site_check --> reported: site online
  state reported <<choice>>
  reported --> Error
  reported --> Offline: no heartbeat 5 min
  reported --> NeedsCalibration
  reported --> Running
  reported --> Idle
  Idle --> IdleCalibrationDue: due within 7 days
  NeedsCalibration: Needs calibration
  IdleCalibrationDue: Idle, with Calibration due note
```

Display priority (sort and summary order): **Error, Offline, Needs calibration, Running, Idle**.

## Entities this ticket reads

```mermaid
erDiagram
  SITE ||--o{ INSTRUMENT : hosts
  INSTRUMENT ||--o| RUN : "current run (when Running)"
  SITE {
    string id
    string name
    string timezone
    string connectivity "online | offline"
    datetime lastSyncedAt
  }
  INSTRUMENT {
    string id
    string name
    string type "sequencer | liquid_handler"
    string state "idle | running | needs_calibration | error | offline"
    datetime calibrationDueAt
    datetime lastSeenAt
    string faultMessage "only when error"
  }
  RUN {
    string id
    int progress
    int sampleCount
  }
```

`faultMessage` is a display field on mock data. **Proposed object-model addition:** an Instrument field for the latest fault description, needed by BL-1 and BL-2.
