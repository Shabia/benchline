# Object model

The entities in Benchline, their states, how they change and who may change them. **Code must follow this file exactly.** If a ticket needs a state, transition or permission that is not here, the agent stops and proposes a change to this file in its plan instead of inventing one.

State names in code use the `code` value; the UI uses the **Label** exactly as written (see `content-guidelines.md`).

## Entity relationships

```mermaid
erDiagram
  SITE ||--o{ INSTRUMENT : hosts
  SITE ||--o{ USER : "has members"
  USER }o--|| ROLE : has
  INSTRUMENT ||--o{ RUN : performs
  RUN }o--|{ SAMPLE : processes
  RUN ||--o{ QC_CHECK : "is gated by"
  INSTRUMENT ||--o{ CALIBRATION : "has history of"
  USER ||--o{ AUDIT_EVENT : "is actor of"
  AUDIT_EVENT }o--|| INSTRUMENT : "may concern"
  AUDIT_EVENT }o--|| RUN : "may concern"
  AUDIT_EVENT }o--|| QC_CHECK : "may concern"
```

## Site

A physical lab location.

| Field | Notes |
| --- | --- |
| `id`, `name`, `city` | For example "Basel". |
| `timezone` | IANA name. Times are shown in the site's local time. |
| `connectivity` | `online` or `offline`. |
| `lastSyncedAt` | When the site last reported to Benchline. |

**Offline sites.** When a site is `offline`, every instrument at that site is shown as **Offline** and its data is the last known data, labelled with "Last updated" time. No actions can be taken on offline instruments. Events that happen at the site while offline are synced later with their original timestamps (see `compliance.md`).

## Instrument

| Field | Notes |
| --- | --- |
| `id`, `name` | Name is a plain description, for example "Sequencer Bay 2". |
| `type` | `sequencer` or `liquid_handler`. |
| `siteId` | One site. |
| `state` | See below. |
| `currentRunId` | Set only when `state` is `running`. |
| `lastCalibratedAt`, `calibrationDueAt` | Calibration is due every 90 days. |
| `lastSeenAt` | Last heartbeat from the instrument. |

### States

| code | Label | Meaning | Can start a run? |
| --- | --- | --- | --- |
| `idle` | Idle | Available and calibrated. | Yes |
| `running` | Running | A run is in progress. | No |
| `needs_calibration` | Needs calibration | Calibration is overdue or required after an error. | No (hard block, cannot be overridden) |
| `error` | Error | A fault stopped the instrument. Needs attention. | No |
| `offline` | Offline | No heartbeat for 5 minutes, or the site is offline. | No |

**Priority for display and sorting** (most urgent first): Error, Offline, Needs calibration, Running, Idle.

**Calibration due soon** is not a state. It is a warning shown on Idle instruments whose `calibrationDueAt` is within 7 days.

### Transitions

```mermaid
stateDiagram-v2
  [*] --> idle
  idle --> running: run started
  running --> idle: run completed or cancelled
  running --> error: fault reported
  idle --> error: fault reported
  idle --> needs_calibration: calibration due date passes
  error --> needs_calibration: error cleared, recalibration required
  error --> idle: error cleared
  needs_calibration --> idle: calibration recorded
  idle --> offline: no heartbeat 5 min
  running --> offline: no heartbeat 5 min
  error --> offline: no heartbeat 5 min
  needs_calibration --> offline: no heartbeat 5 min
  offline --> idle: heartbeat returns (reports state)
  offline --> running: heartbeat returns (reports state)
  offline --> error: heartbeat returns (reports state)
  offline --> needs_calibration: heartbeat returns (reports state)
```

Every transition creates an Audit Event. Transitions caused by the instrument or the system record the actor as `instrument` or `system`.

## Sample

| Field | Notes |
| --- | --- |
| `id`, `label` | Label is the tube or plate barcode, for example "S-2291". |
| `type` | `dna`, `rna` or `library`. |
| `project` | Free text project code. |
| `siteId` | Samples can only be run at the site where they are stored. |
| `status` | `registered`, `queued`, `in_run`, `complete`, `failed`. |

Only `registered` samples can be added to a new run.

## Run

A batch of samples processed on one instrument.

| Field | Notes |
| --- | --- |
| `id` | For example "R-1042". |
| `instrumentId`, `sampleIds` | One instrument; 1 to 96 samples. |
| `state` | See below. |
| `preparedBy`, `startedBy` | Users. |
| `progress` | 0 to 100, only while `running`. |

### States

| code | Label | Meaning |
| --- | --- | --- |
| `draft` | Draft | Being prepared. Samples and instrument may change. |
| `ready` | Ready to start | Prepared and all checks passed or overridden. Waiting for someone allowed to start it. |
| `blocked` | Blocked by checks | At least one check failed and has not been overridden. |
| `running` | Running | Started on the instrument. |
| `completed` | Completed | Finished successfully. |
| `failed` | Failed | Stopped by an instrument error. Samples return to `registered` unless marked failed. |
| `cancelled` | Cancelled | Stopped by a user before completion. |

### Transitions

```mermaid
stateDiagram-v2
  [*] --> draft: technician or above prepares
  draft --> blocked: checks run, one or more failed
  draft --> ready: checks run, all passed
  blocked --> ready: lab manager overrides failed QC (reason required)
  blocked --> draft: preparer changes samples or instrument
  ready --> running: scientist or lab manager starts
  ready --> draft: preparer edits
  running --> completed
  running --> failed: instrument error
  running --> cancelled: scientist or lab manager cancels (reason required)
  draft --> cancelled: preparer discards
```

## QC Check

Automatic checks run when a run moves out of `draft`.

| type | What it checks | Can be overridden? |
| --- | --- | --- |
| `sample_qc` | Sample concentration and quality are within range. | Yes, by a lab manager, with a reason. |
| `calibration` | Instrument calibration is in date. | **No.** Recalibrate first. |
| `instrument_available` | Instrument is Idle and online. | No. |
| `reagents` | Reagent kit on the instrument is in date. | Yes, by a lab manager, with a reason. |

| Field | Notes |
| --- | --- |
| `result` | `passed`, `failed`, `overridden`. |
| `detail` | Human readable, for example "2 of 24 samples below 2 ng/µL". |
| `overriddenBy`, `overriddenAt`, `overrideReason` | Required together when `result` is `overridden`. Reason is at least 10 characters. |

## User and Role

| Field | Notes |
| --- | --- |
| `id`, `name` | |
| `role` | `technician`, `scientist`, `lab_manager`. One role per user. |
| `siteIds` | Sites the user can act on. Users can view all sites. |

### Permissions

✓ = allowed, blank = not allowed. Actions on another site need membership of that site. Nobody can act on an Offline instrument.

| Action | Technician | Scientist | Lab manager |
| --- | :-: | :-: | :-: |
| View instruments, runs, samples and audit log | ✓ | ✓ | ✓ |
| Prepare a run (create, edit or discard a draft) | ✓ | ✓ | ✓ |
| Start a run that is Ready to start |  | ✓ | ✓ |
| Override a failed overridable QC check (reason required) |  |  | ✓ |
| Override calibration or availability checks |  |  |  |
| Cancel a running run (reason required) |  | ✓ | ✓ |
| Record a calibration | ✓ | ✓ | ✓ |
| Clear an instrument error |  | ✓ | ✓ |

**UI rule for permissions:** if the user cannot do an action, show it disabled with a reason ("Only scientists and lab managers can start runs"), or explain who can do the next step. Do not hide actions that are part of the user's workflow, because hiding them makes the next step invisible. Actions that are never part of the role's workflow (for example override for a technician) may be replaced by an explanation instead of a disabled button.

## Audit Event

See `compliance.md` for what must be recorded.

| Field | Notes |
| --- | --- |
| `id`, `occurredAt` | `occurredAt` is when it happened at the site, not when it was synced. |
| `syncedAt` | Set when the event arrived later from an offline site. |
| `actor` | A user id, or `instrument` or `system`. |
| `action` | For example `instrument.state_changed`, `run.started`, `qc_check.overridden`. |
| `objectType`, `objectId` | What it concerns. |
| `fromState`, `toState` | For state changes. |
| `reason` | Required for overrides, cancellations and error clears. |
| `siteId` | Where it happened. |
