# Compliance and audit

Lab teams work under quality rules (for example GLP or GMP style regimes) where every change to a record must be attributable and traceable. Benchline follows the **ALCOA+** principles: data is Attributable, Legible, Contemporaneous, Original and Accurate, plus Complete, Consistent, Enduring and Available.

This is a fictional demo with mock data. The rules below are the product's design requirements, not a claim of regulatory certification.

## The rule
**Every state change and every override is logged with who, when and why.**

## What creates an Audit Event
| Action | Reason required? |
| --- | --- |
| Any instrument state change (including by instrument or system) | No |
| Run prepared, edited, submitted, started, completed, failed | No |
| Run cancelled or draft discarded | Yes (cancel); no (discard draft) |
| QC check failed | No |
| **QC check overridden** | **Yes, at least 10 characters** |
| Calibration recorded | No (note optional) |
| Instrument error cleared | Yes |
| Role or site membership changed | No |

## What every Audit Event records
- **Who:** user name and role at the time, or `Instrument` or `System`.
- **When:** `occurredAt` at the site, stored in UTC, shown in site local time.
- **What:** action in plain words, the object (with link), and from state to state.
- **Why:** the reason, where required. Shown in full, never truncated without a way to expand.
- **Where:** site.

## Rules for the UI
1. **The audit log is append-only.** No edit or delete actions exist anywhere in the UI.
2. **Overrides are never silent.** An overridden check stays visible with the label "Overridden", who did it, when and why. It is not shown as "Passed".
3. **A reason field is required before the override button is enabled.** Show the minimum length and a character count.
4. **Confirm before recording.** Overrides and cancellations use a `Dialog` with `role="alertdialog"` that states "This will be recorded in the audit log with your name, the time and your reason."
5. **Show the trail where the decision is made.** Instrument and run detail pages show their own audit events. The user should never need to leave the page to see why something is in its state.
6. **Offline sites.** Events that happened while a site was offline keep their original `occurredAt` and are marked "Synced later" with the sync time. Order is by `occurredAt`.
7. **Who is acting is always visible.** The header shows the current user and role; confirmation dialogs repeat it for overrides ("You are overriding as Tom Reilly, Lab manager").

## Readable audit entries
Write entries as a sentence, newest first:

> **Tom Reilly** (Lab manager) overrode the sample QC check on run R-1042. Reason: "Low concentration expected for degraded FFPE samples; approved by PI." 15 Dec 2026, 14:32 Cambridge time.

> **Instrument** changed Sequencer Bay 2 from Running to Error. 15 Dec 2026, 09:12 Cambridge time.
