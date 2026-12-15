# BL-3 Start sample run flow with role-based permissions and QC override

**Project:** Benchline
**Priority:** High
**Depends on:** BL-1, BL-2
**Status:** Backlog

## Goal
Let lab teams prepare and start a sample run safely: the right samples on a calibrated instrument, with checks enforced, the right person starting it, and every exception recorded.

## User stories
- As **Amara, a technician**, I want to prepare a run (samples, instrument, checks) so that a scientist can start it without sending it back.
- As **a scientist**, I want to review a prepared run and start it.
- As **Tom, a lab manager**, I want to override a failed QC check when the science justifies it, with my reason recorded, so that work is not blocked by a rule that does not fit the case.

## Acceptance criteria
1. `/runs/new` is a four-step flow using `Stepper`: Choose samples, Choose instrument, QC and calibration, Approve. Back keeps all entered data; focus moves to each step's heading.
2. **Choose samples:** only Registered samples at the user's site, 1 to 96, with a count of selected samples.
3. **Choose instrument:** instruments at the same site; only Idle instruments can be chosen, and others say why not (for example "Needs calibration").
4. **QC and calibration:** runs the checks from the object model and shows each as Passed, Failed or Overridden with detail. Calibration and availability failures are hard blocks and cannot be overridden by anyone.
5. **Override:** only a lab manager sees "Override QC check" on overridable failures. It opens a `Dialog` (`alertdialog`) with a required reason of at least 10 characters, a statement that it will be recorded, and who is overriding. Overridden checks stay labelled Overridden.
6. **Approve:** a summary of samples, instrument and checks. Scientists and lab managers see "Start run". Technicians see "Submit for start", which sets the run to Ready to start, and are told a scientist will start it.
7. **Confirmation:** starting asks for confirmation in a `Dialog` naming the run and instrument.
8. **Progress:** after starting, the run detail page shows Running with progress, and a success `Toast`.
9. **Failure states:** if the instrument goes offline or errors before start, show the error pattern message, keep the selections, and offer to choose another instrument. A failed run shows Failed with the reason.
10. Every state change, check result, override and start creates an audit event per compliance.md.
11. Permissions are enforced in `src/lib/permissions.ts` and match the permissions table. The demo role switcher changes what is allowed.

## Out of scope
- Editing a run after it starts, scheduling, notifications by email.

## Knowledge base
- [object-model.md](../../../knowledge-base/object-model.md): Run and QC Check states, transitions, permissions
- [personas.md](../../../knowledge-base/personas.md)
- [information-architecture.md](../../../knowledge-base/information-architecture.md): Start sample run structure
- [compliance.md](../../../knowledge-base/compliance.md): overrides, reasons, confirmation
- [accessibility.md](../../../knowledge-base/accessibility.md): A9, A14, A20 to A24
- [content-guidelines.md](../../../knowledge-base/content-guidelines.md): confirmations, error pattern, button labels
