# Information architecture

## Principles
- **Fleet first.** The default view is the instrument list, because the most frequent question is "what is happening right now?".
- **Exceptions first.** Lists sort by state priority (Error, Offline, Needs calibration, Running, Idle), then name.
- **Every view is a URL.** Filters live in the query string so a view can be bookmarked and shared, for example `/instruments?site=basel&state=error`.
- **Two clicks to any instrument.** List, then detail.

## Site map

```mermaid
flowchart TD
  A[Instruments<br/>/instruments] --> B[Instrument detail<br/>/instruments/:id]
  B --> C[Start sample run<br/>/runs/new?instrument=:id]
  A --> C
  C --> D[Run detail<br/>/runs/:id]
  B --> D
  E[Runs<br/>/runs] --> D
  F[Audit log<br/>/audit] -.-> B
  F -.-> D
```

| Page | Path | Purpose | Ticket |
| --- | --- | --- | --- |
| Instruments | `/instruments` (`/` redirects here) | Fleet list, health summary, site and state filters. | BL-1 |
| Instrument detail | `/instruments/[id]` | Current run, calibration history, recent events, audit log for one instrument. | BL-2 |
| Start sample run | `/runs/new` | Four-step flow: samples, instrument, checks, approve. | BL-3 |
| Run detail | `/runs/[id]` | Run progress, outcome and its audit trail. | BL-3 |
| Runs | `/runs` | List of runs. | Later |
| Audit log | `/audit` | Global, filterable audit log. | Later |

## Global layout

- **Header** (every page): product name "Benchline", primary navigation, and on the right the current user's name and role.
- **Primary navigation:** Instruments, Runs, Audit log. The current page is marked with `aria-current="page"` and a visible indicator that is not colour alone (underline plus weight).
- **Demo role switcher:** because this is a demo with no login, the header has a "Viewing as" control to switch between Technician, Scientist and Lab manager. It is clearly labelled as a demo control.
- **Main content:** page title (h1), optional page actions on the right, then content. Maximum width for reading comfort; tables may use full width.
- **Toasts** appear bottom right.

## Instruments page structure (BL-1)
1. Page title "Instruments" and primary action "Start sample run".
2. Health summary: one count per state, each a link that applies that state filter. Offline sites are named.
3. Filters: Site (All sites, or one site) and State. Show the number of results.
4. Instrument table: name (link to detail), type, site, state (StatusBadge), current run or next calibration, last updated.
5. Empty state when filters match nothing, with "Clear filters".

## Instrument detail structure (BL-2)
1. Breadcrumb "Instruments / <name>", title, StatusBadge, site and last updated.
2. Actions allowed for the current role and state (start run, record calibration, clear error).
3. Sections: Current run, Calibration history, Recent events, Audit log.

## Start sample run structure (BL-3)
Stepper with four steps. Each step has Back and Continue; data is kept when moving back.
1. **Choose samples:** registered samples at the user's site.
2. **Choose instrument:** instruments at the same site, with state; only Idle instruments can be selected, others explain why not.
3. **Checks:** QC and calibration results; failed checks explained; override available to lab managers where allowed.
4. **Approve:** summary, then "Start run" (scientist, lab manager) or "Submit for start" (technician).
Then the run detail page shows progress, success or failure.
