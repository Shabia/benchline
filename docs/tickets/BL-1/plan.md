# BL-1 plan: Instrument list with states, site filter and health summary

**Ticket:** BL-1 (Linear PLA-2) · **Branch:** `bl-1-instrument-list` · **Author:** agent · **Status:** plan ready, building next

## Goal
One page that answers "what needs my attention right now?" across every site, for Tom (lab manager, fleet-wide, exceptions first) and Amara (technician, "which instruments at my site are free?").

## Scope
- `/instruments` page, with `/` redirecting to it.
- Global layout shell from information-architecture.md: skip link, header with product name, primary navigation and current user with role.
- Health summary, site and state filters (URL based), instrument table, empty state, offline site handling, "Calibration due" note.
- Mock data in `src/mocks/` covering every state, 3 sites (one offline) and 12 instruments.
- `src/lib/permissions.ts` with the full permissions table (only "prepare a run" is used here).

## Out of scope
Instrument detail (BL-2), run flow (BL-3), column sorting, search, pagination, live updates, the demo role switcher (needed first in BL-3).

## Knowledge-base rules applied

| Rule | Source | How it shows up |
| --- | --- | --- |
| Exact state labels and codes | object-model.md, Instrument states | StatusBadge labels; `needs_calibration` maps to the badge's `calibration` status |
| Display priority Error, Offline, Needs calibration, Running, Idle | object-model.md | Default sort, and the order of the health summary |
| Offline site makes all its instruments Offline, with last known data | object-model.md, Site | Effective state is derived from site connectivity; details show last known state |
| "Calibration due" is a note, not a state | object-model.md | Text in the details column for Idle instruments due within 7 days |
| Filters in the query string | information-architecture.md, Principles | `?site=basel&state=error`; summary counts are links |
| Status never by colour alone | accessibility.md A4 to A6 | StatusBadge everywhere; summary counts say "3 Error" in text |
| Captioned table, row headers, landmarks, one h1 | accessibility.md A15 to A17 | Table caption, instrument name as row header, header/nav/main |
| Links make sense out of context | accessibility.md A18 | Instrument names are the links |
| Skip link | accessibility.md A11 | "Skip to main content" first in the tab order |
| Filters do not change context on input | accessibility.md A7 (and WCAG 3.2.2) | Filters apply with an "Apply filters" button, not on change |
| Site local time, relative time with absolute available | content-guidelines.md, Dates and times | "12 min ago" with full time in `<time title>` |
| Offline wording | content-guidelines.md | "Boston is offline. Showing data from 03:05 Boston time." |
| Empty state wording | content-guidelines.md | "No instruments match these filters" plus Clear filters |
| Read only page | compliance.md | No audit events created; nothing changes state |

## Components
StatusBadge, Table, Card, EmptyState, Button. No new components built.

## Data
- `src/mocks/clock.ts`: fixed demo "now" (15 Dec 2026, 09:30 UTC) so relative times and screenshots are stable.
- `src/mocks/sites.ts`: Cambridge (online), Basel (online), Boston (offline since 08:05 UTC).
- `src/mocks/instruments.ts`: 12 instruments across all states; one Idle instrument due for calibration in 3 days.
- `src/lib/instruments.ts`: effective state, priority sort, filter and count helpers.

## Proposed design-system changes (not built)
1. **Select** component: the filters use native `<select>` elements with token classes as the closest option. A proper Select would standardise height, border and focus with Button.
2. **Link** component (or a link style token set): inline and standalone links are styled ad hoc with `text-fg-link underline`.
3. **InlineAlert** component: the offline site message uses a Card. An alert with tone (info, warning, offline) would be clearer and announceable.
4. **Stat** or summary count component for the health summary.

## Open questions for the designer
1. **Navigation for pages that do not exist yet.** IA lists Instruments, Runs and Audit log. I show only Instruments until those tickets land, to avoid dead links. OK?
2. **Offline instruments: show last known state?** The object model says show Offline. I show Offline as the badge and the last known state in the details text ("Last known: Running"). Is that the right balance?
3. **Health summary counts include Offline from offline sites.** Tom might want "Boston offline (4 instruments)" grouped instead of mixed into the Offline count. I chose a single Offline count plus a site-level message.
4. **Calibration due window** is 7 days per the object model. Should the summary also count "Calibration due soon"? Not done, because it is not a state.
