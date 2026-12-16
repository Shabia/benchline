# Object model

The entities in Optimal, their states, how they change and who may change them. **Code must follow this file exactly.** If a ticket needs a state, transition or permission that is not here, the agent stops and proposes a change to this file in its plan instead of inventing one.

State names in code use the `code` value; the UI uses the **Label** exactly as written (see `content-guidelines.md`).

## Entity relationships

```mermaid
erDiagram
  PERSON ||--o{ MEASUREMENT : has
  BIOMARKER ||--o{ MEASUREMENT : "is measured by"
  CATEGORY ||--o{ BIOMARKER : groups
  PERSON ||--o{ SOURCE : connects
  SOURCE ||--o{ MEASUREMENT : provides
  PERSON ||--o{ BIO_AGE_ESTIMATE : has
  BIO_AGE_ESTIMATE }o--o{ MEASUREMENT : "uses as inputs"
  PERSON ||--o{ SHARE : grants
  PERSON ||--o{ AUDIT_EVENT : "is subject of"
```

## Person

The owner of the data. There is one person per account.

| Field | Notes |
| --- | --- |
| `id`, `displayName` | |
| `sex` | `female`, `male` or `not_set`. Optional. Used **only** to choose sex-specific reference ranges where they exist. |
| `unitSystem` | `si` (mmol/L, µmol/L) or `conventional` (mg/dL). Defaults to `si`. |

**Optimal never stores or asks for date of birth or age.** Nothing in the product, including biological age, depends on chronological age. See `biomarker-reference.md`.

## Category

`metabolic`, `lipids`, `inflammation`, `blood_count`, `liver`, `kidney`, `cardiovascular`, `vitamins_minerals`, `hormones`. Labels in `biomarker-reference.md`.

## Biomarker (catalogue)

A definition, not a result. The catalogue lives in `biomarker-reference.md` and in mock data.

| Field | Notes |
| --- | --- |
| `id`, `name`, `shortName` | For example "Glycated haemoglobin", "HbA1c". |
| `category` | One category. |
| `unit` | Canonical SI unit; conversion factor for conventional units. |
| `referenceRange` | `low`, `high` (either may be open). Sex-specific where noted. |
| `optimalRange` | Optional, narrower than the reference range. |
| `retestIntervalDays` | After this, the latest result counts as old. Default 365. |
| `description` | One or two plain sentences: what it measures and why it matters. |
| `usedInBiologicalAge` | Whether it is an input to the biological age estimate. |

## Measurement

One result for one biomarker.

| Field | Notes |
| --- | --- |
| `id`, `biomarkerId`, `personId`, `sourceId` | |
| `value`, `unit` | Stored in the canonical unit. |
| `takenAt` | When the sample was taken (not when it was imported). |
| `originalValue` | Set when a person edits a value by hand. The original is never overwritten. |
| `editedAt`, `editReason` | Required together with `originalValue`. |

### Biomarker state (derived from the latest measurement)

| code | Label | Rule | Badge tone |
| --- | --- | --- | --- |
| `optimal` | In optimal range | Inside the optimal range. (Label is never just "Optimal", to avoid confusion with the product name.) | success |
| `in_range` | In range | Inside the reference range but outside the optimal range, or no optimal range defined. | info |
| `borderline` | Borderline | Inside the reference range, within 10% of the range width from a limit. | warning |
| `above_range` | Above range | Above the reference range. | danger |
| `below_range` | Below range | Below the reference range. | danger |
| `no_recent_data` | No recent data | Never measured, or latest result older than `retestIntervalDays`. | neutral |

Rules:
- `borderline` takes priority over `optimal` and `in_range`.
- `no_recent_data` takes priority over every other state. The last value is still shown, labelled with its date.
- **Display priority** (most attention first): Above range, Below range, Borderline, No recent data, In range, In optimal range.

### Trend (derived, not a state)

Compares the latest two measurements: `up`, `down` or `stable` (change under 3%). Shown as an arrow **and** text ("Up 8% since 12 Jun 2026"). Trend never says "better" or "worse" on its own; whether up is good depends on the marker and is explained in words.

## Source

Where measurements come from.

| Field | Notes |
| --- | --- |
| `id`, `name` | For example "Annual blood panel (lab upload)", "Home blood pressure cuff". |
| `type` | `lab_report`, `device` or `manual`. |
| `expectedIntervalDays` | How often new data is expected. |
| `syncState` | See below. |
| `lastSyncedAt` | |

### Source sync states

| code | Label | Meaning | Badge tone |
| --- | --- | --- | --- |
| `synced` | Up to date | New data within the expected interval. | success |
| `stale` | Stale | No new data within the expected interval. | inactive |
| `failed` | Needs reconnecting | The last import or sync failed. | danger |

Measurements from a stale or failed source are still shown, with their date. Never present old data as current.

## Biological age estimate

| Field | Notes |
| --- | --- |
| `id`, `calculatedAt` | |
| `method` | `kdm_biomarker_only` (see `biomarker-reference.md`). |
| `value` | Years, one decimal place. |
| `interval` | Lower and upper bound of the uncertainty range, in years. |
| `inputsUsed` | Measurement IDs, one per input biomarker. |
| `inputsMissing` | Input biomarkers with no measurement in the last 365 days. |
| `drivers` | Each input's contribution in years (positive adds, negative subtracts). |

### Estimate states

| code | Label | Rule |
| --- | --- | --- |
| `available` | Estimate available | At least 7 of the 9 inputs have a measurement within 365 days. |
| `insufficient_data` | Not enough data | Fewer than 7 inputs. Show which are missing. Never show a number. |

A new estimate is calculated whenever an input measurement is added or edited. Past estimates are kept so the person can see change over time.

## Share and roles

| Role | Who | Can |
| --- | --- | --- |
| Owner | The person | Everything: view, add and edit results, manage sources, share, export, delete. |
| Viewer | Someone the owner invites | View results, trends and biological age. Cannot edit, share, export or delete. |

| Share field | Notes |
| --- | --- |
| `viewerName`, `viewerEmail` | |
| `grantedAt`, `expiresAt` | Shares expire after 90 days by default. |
| `state` | `active`, `expired`, `revoked`. |

### Permissions

| Action | Owner | Viewer |
| --- | :-: | :-: |
| View biomarkers, trends, biological age | ✓ | ✓ |
| Add results (upload or manual) | ✓ | |
| Edit a value (reason required) | ✓ | |
| Connect or reconnect a source | ✓ | |
| Share or revoke access | ✓ | |
| Export or delete data | ✓ | |

**UI rule:** viewers never see edit, share, export or delete actions. A banner says "You are viewing <name>'s results (read only)".

## Audit event

See `privacy-and-data.md` for what must be recorded.

| Field | Notes |
| --- | --- |
| `id`, `occurredAt` | |
| `actor` | Owner, a viewer, or `system`. |
| `action` | For example `measurement.edited`, `share.granted`, `share.revoked`, `source.import_failed`, `data.exported`. |
| `objectType`, `objectId` | |
| `from`, `to` | For edits: the original and new value. |
| `reason` | Required for edits and deletions. |
