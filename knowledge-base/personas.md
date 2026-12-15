# Personas

Two primary personas. A third role, **scientist**, appears in the object model; scientists use Benchline mainly to start runs they have designed and to check results, and share most of the technician's needs on the run flow.

---

## Amara Osei, lab technician

**Role in Benchline:** Technician
**Works at:** Cambridge site, sequencing core
**Experience:** 4 years at the bench; confident with instruments, not interested in software for its own sake.

### Context of use
- Works standing at a bench or beside an instrument, often wearing gloves. Uses a shared desktop on a trolley or a wall-mounted screen, sometimes a tablet.
- Checks Benchline in short bursts (30 seconds to 2 minutes) between hands-on tasks, many times a shift.
- The lab is noisy and busy. Interruptions are constant; Amara often leaves a task half-done and comes back to it.
- Shares the workstation with colleagues, so sessions switch users often.

### Goals
- Know at a glance which instruments are free, busy or need attention, without opening each one.
- Prepare a run (samples, instrument, checks) quickly and correctly, so the scientist can start it without sending it back.
- Spot calibration that is about to expire before it blocks a run.
- Leave a clear trail so the next shift knows what happened.

### Frustrations
- Status shown only by small coloured dots, which are hard to read across a room and impossible for a colleague with colour blindness.
- Losing a half-finished form when a page refreshes or the session times out.
- Error messages like "Something went wrong" that do not say what to do next.
- Having to ask someone with more permissions to do a step, without knowing in advance that the step needs them.

### What this means for design
- Status must be readable from a distance: icon plus text label, never colour alone.
- Keep progress through multi-step flows; never lose entered data on error.
- Show, before the user tries, which steps need another role ("A scientist will need to start this run").
- Large, clear targets and plain language.

---

## Tom Reilly, lab manager

**Role in Benchline:** Lab manager
**Works across:** Cambridge, Basel and Boston sites
**Experience:** 12 years in lab operations; accountable for instrument uptime, compliance and audit readiness.

### Context of use
- Mostly at a desk, on a large monitor, with Benchline open all day in a tab.
- Starts the day with a fleet overview across all sites, then drills into problems.
- Prepares for internal and external audits several times a year and must be able to show who did what, when and why.
- Sometimes works from home or while travelling between sites. One site (Boston) has an unreliable connection and goes offline regularly.

### Goals
- See the health of the whole fleet across sites in one place, and the exceptions first (errors, overdue calibration, offline).
- Make judgement calls on exceptions, such as overriding a failed QC check when the science justifies it, and have that decision recorded properly.
- Trust that the audit trail is complete, including actions taken while a site was offline.
- Reduce time spent chasing people for status updates.

### Frustrations
- Dashboards that hide problems in averages ("94% healthy") instead of listing which instruments need attention.
- Overrides that are either impossible (blocking real work) or too easy (a single click with no reason recorded).
- Not knowing whether data from an offline site is current or stale.
- Audit logs that are technically complete but unreadable.

### What this means for design
- Health summary shows counts by state and links straight to the filtered list.
- Overrides are deliberate: a separate, clearly labelled action, a required reason, and a confirmation that says it will be recorded.
- Always show when data was last updated, and flag offline sites clearly.
- Audit log is human-readable: who, what, from which state to which, when (site local time) and why.
