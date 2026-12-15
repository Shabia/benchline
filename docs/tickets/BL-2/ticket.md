# BL-2 Instrument detail view

**Project:** Benchline
**Priority:** High
**Depends on:** BL-1
**Status:** Backlog

## Goal
Show everything about one instrument in one place, so a user can understand why it is in its current state and what to do next without leaving the page.

## User story
As **Tom, a lab manager**, I want to see an instrument's current run, calibration history, recent events and audit log, so that I can explain its state to an auditor or a colleague.

As **Amara, a lab technician**, I want to know whether an instrument is ready for my next run and what is blocking it if not.

## Acceptance criteria
1. `/instruments/[id]` shows a breadcrumb back to Instruments, the instrument name as the `h1`, its `StatusBadge`, type, site and last updated time (site local time).
2. **Current run** section: run ID, samples count, progress and estimated time remaining when Running; an `EmptyState` otherwise.
3. **Calibration history** section: a table of past calibrations (date, who, result), with next due date prominent and a "Calibration due" or "Overdue" note where relevant.
4. **Recent events** section: the last 10 state changes and run events, newest first, in readable sentences.
5. **Audit log** section: audit events for this instrument written as in compliance.md, including actor, role, from and to state, reason and time. Events synced late from an offline site are marked "Synced later".
6. **Actions** follow the permissions table and the current state: Start sample run (Idle only), Record calibration, Clear error (scientist and lab manager, reason required). Unavailable actions are disabled with the reason.
7. Clearing an error or recording a calibration changes the state per the object model, creates an audit event, and confirms with a `Toast`.
8. Offline instruments are read only and show "Showing data from <time>".
9. Unknown instrument IDs show a helpful not found state with a link back to the list.

## Out of scope
- Editing instrument details, the run flow (BL-3).

## Knowledge base
- [object-model.md](../../../knowledge-base/object-model.md): Instrument transitions, permissions table, Audit Event
- [information-architecture.md](../../../knowledge-base/information-architecture.md): Instrument detail structure
- [compliance.md](../../../knowledge-base/compliance.md): readable audit entries, reasons, Synced later
- [accessibility.md](../../../knowledge-base/accessibility.md): A9, A14, A20 to A24
- [content-guidelines.md](../../../knowledge-base/content-guidelines.md): dates and times, error pattern, success messages
