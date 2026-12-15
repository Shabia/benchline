# BL-1 Instrument list with states, site filter and health summary

**Project:** Benchline
**Priority:** High (first ticket; other pages link from here)
**Status:** Ready for agent

## Goal
Give lab teams an at-a-glance view of every instrument across all sites, with the instruments that need attention first, so they can decide what to act on without opening each instrument.

## User story
As **Tom, a lab manager** responsible for three sites, I want to see the health of the whole fleet and filter it by site, so that I can spot errors, offline instruments and overdue calibration first thing in the morning.

As **Amara, a lab technician**, I want to see which instruments at my site are free, so that I can prepare the next run quickly.

## Acceptance criteria
1. `/instruments` lists every instrument with: name (links to its detail page), type, site, state, current run or next calibration date, and last updated time.
2. State is shown with `StatusBadge` using the exact labels from the object model: Idle, Running, Needs calibration, Error, Offline.
3. Default sort is by state priority (Error, Offline, Needs calibration, Running, Idle), then by name.
4. A **health summary** above the list shows a count for each state. Each count links to the list filtered by that state.
5. A **site filter** offers "All sites" and each site. The selected site is kept in the URL (`?site=basel`) so the view can be shared.
6. A **state filter** works the same way (`?state=error`). Site and state filters combine.
7. The number of results is shown, and an `EmptyState` with "Clear filters" appears when nothing matches.
8. When a site is **offline**, its instruments show as Offline with their last known data and "Last updated" time, and the summary names the offline site.
9. Idle instruments with calibration due within 7 days show a "Calibration due" note (not a new state).
10. "Start sample run" is the page's primary action (it may link to a placeholder until BL-3).
11. Meets accessibility rules A1 to A29 where relevant, including no status by colour alone and a captioned table.
12. Mock data covers every state and at least one offline site (3 sites, about 12 instruments).

## Out of scope
- Instrument detail page (BL-2) and the run flow (BL-3).
- Sorting by other columns, search, pagination.
- Real-time updates.

## Knowledge base
- [personas.md](../../../knowledge-base/personas.md)
- [object-model.md](../../../knowledge-base/object-model.md): Instrument states, display priority, Site offline rules
- [information-architecture.md](../../../knowledge-base/information-architecture.md): Instruments page structure, global layout, URL filters
- [accessibility.md](../../../knowledge-base/accessibility.md): A4 to A6, A15 to A19
- [content-guidelines.md](../../../knowledge-base/content-guidelines.md): state labels, dates and times, empty states, offline wording
- [compliance.md](../../../knowledge-base/compliance.md): read only here; no audit events are created
