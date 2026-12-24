# Information architecture

## Principles
- **Attention first.** The default view answers "does anything need my attention?": out-of-range and borderline markers first.
- **Values never travel alone.** Wherever a value appears, its unit, its date and its state appear too; ranges are one click away at most.
- **Every view is a URL.** Filters live in the query string, for example `/biomarkers?category=lipids&state=above_range`.
- **Two clicks to any biomarker.** Overview or list, then detail.
- **Explain, then show detail.** Plain-language summary first, numbers and methods after.

## Site map

```mermaid
flowchart TD
  O[Overview<br/>/] --> L[Biomarkers<br/>/biomarkers]
  O --> A[Biological age<br/>/biological-age]
  L --> D[Biomarker detail<br/>/biomarkers/:id]
  A --> D
  O --> R[Results<br/>/results]
  R --> N[Add results<br/>/results/new]
  O --> S[Sharing<br/>/sharing]
```

| Page | Path | Purpose | Ticket |
| --- | --- | --- | --- |
| Overview | `/` | Biological age headline, counts by state, markers needing attention, source health. | Later (uses BL-1 to BL-3 parts) |
| Biomarkers | `/biomarkers` | Every biomarker with latest value, state, trend; category and state filters. | BL-1 |
| Biomarker detail | `/biomarkers/[id]` | Trend over time against ranges, explanation, all results with source and edits. | BL-2 |
| Biological age | `/biological-age` | Estimate, range, drivers, inputs used and missing, history, method. | BL-3 |
| Results | `/results` | Every import and manual entry, by date and source. | Later |
| Add results | `/results/new` | Multi-step: upload or enter, match to biomarkers, review, confirm. | Later |
| Sharing | `/sharing` | Invite, see and revoke viewers; audit of access. | Later |

Until the Overview exists, `/` redirects to `/biomarkers`.

## Global layout
- **Header** (every page): product name "Optimal", primary navigation, and on the right the person's name. When a viewer is looking, a read-only banner sits under the header.
- **Primary navigation:** Biomarkers, Biological age, Results, Sharing. Only pages that exist are shown. The current page uses `aria-current="page"` and an underline plus weight, not colour alone.
- **Demo control:** a "Viewing as" switch (Owner or Viewer) in the header, clearly labelled as a demo control, appears from the first ticket that needs it.
- **Footer note** on every page: "Optimal is a design demo with synthetic data. It is not medical advice."

## Biomarkers page structure (BL-1)
1. Title "Biomarkers", short description, date of most recent result.
2. Summary: count per state, each a link that filters the list.
3. Filters: Category and State, result count, Clear filters.
4. List grouped or sortable by attention: name (link), latest value with unit, state, trend, date, source.
5. Empty state when filters match nothing; "No recent data" markers still listed.

## Biomarker detail structure (BL-2)
1. Breadcrumb "Biomarkers / <name>", title, state badge, latest value with unit and date.
2. Range visual (value on reference and optimal range) with text equivalent.
3. Trend chart over time with range bands, plus a data table alternative.
4. "What this measures" explanation and why it matters; whether it feeds biological age.
5. All results table: date, value, state, source, edited marker.

## Biological age structure (BL-3)
1. Title, the estimate with its range, date calculated, and the "estimate, not a diagnosis" note.
2. What drove it: each input's contribution in years, largest first, each linking to its biomarker.
3. Inputs used and missing; what to measure to complete it.
4. Change over time.
5. How it is calculated (method, inputs, what it can and cannot claim).
