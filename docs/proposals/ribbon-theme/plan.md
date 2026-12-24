# Ribbon theme: plan

Requested by the designer on 24 Dec 2026, who chose "Ribbon (sea green)" from four mock-ups. There is no ticket for this work, so the plan lives in `docs/proposals/`.

## Goal
Give Optimal a smooth, elegant look of its own: a frosted glass window over flowing DNA ribbons, one sea green for all text, a large light headline, thin outlines and pill buttons.

## Scope
- New tokens: sea green palette, glass surfaces, artwork colours, larger type, larger radii, blur.
- New fonts: Figtree (interface), Newsreader (supporting line), Geist Mono (small labels and buttons).
- New components: `GlassPanel`, `HelixArt`, `CategoryIcon`. `Table` gains a `flush` option.
- The Biomarkers page is rebuilt on these. Same data, states, filters, order and URLs.

## Out of scope
New pages, new data, new states, dark mode, and motion.

## Rules that apply
- **AGENTS.md section 7**: `design-system/` changes only when the designer asks. The designer asked for this theme. `knowledge-base/` is not changed; proposals are below.
- **accessibility.md A1, A2**: text on glass is checked against the darkest point of the artwork behind it, not the average.
- **A4 to A6**: `StatusBadge` and the status colours do not change.
- **A15 to A19**: one h1, native links, `aria-current` on the selected category and state.
- **A28**: works at 320px. The category list collapses behind one button on small screens.
- **object-model.md**: exact state labels and display priority.
- **content-guidelines.md**: value, unit and date stay together, so the date and source column stays (the mock-up left it out).

## User flow
```mermaid
flowchart TD
  A[Open Biomarkers] --> B[Headline: how many are worth a closer look]
  B --> C{Narrow the list?}
  C -- Category in the glass sidebar --> D[List for that category]
  C -- State in the summary or filter --> E[List for that state]
  C -- No --> F[Full list, most attention first]
  D --> G{Any matches?}
  E --> G
  G -- Yes --> H[Open a biomarker, BL-2]
  G -- No --> I[Empty state with Clear filters]
  I --> F
```

## Decisions made while planning
1. **Categories move from a dropdown to the sidebar.** They are links, so each choice is still a URL. State keeps its dropdown and the summary counts.
2. **"Worth a closer look"** counts Above range, Below range and Borderline. No recent data is not included, because it is about age of data, not the value.
3. **People who ask for less transparency** (`prefers-reduced-transparency`) get solid panels.

## Proposed knowledge-base changes (for the designer)
1. `information-architecture.md`, Biomarkers page structure: the title is now a headline with counts, and Category is a sidebar rather than a filter control.
2. `object-model.md` or `content-guidelines.md`: define "worth a closer look", now that it is a number in the headline.
