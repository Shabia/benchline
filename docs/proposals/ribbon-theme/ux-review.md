# UX review: Ribbon theme
Reviewed: 24 Dec 2026 by Claude (the agent that built it)
Result: 14 pass, 0 fail, 5 N/A

| Area | Item | Result | Evidence or fix |
| --- | --- | --- | --- |
| Tokens | No arbitrary values, hex or inline style in components | Pass | All new colours, sizes, radii and blur are in `tokens.json` |
| Components | Built from `@ds/components` | Pass | GlassPanel, HelixArt, CategoryIcon, Table, StatusBadge, EmptyState, Button |
| Components | New components requested | Pass | The designer asked for this theme; each new component has stories |
| States | All six states, exact labels, priority order | Pass | Logic in `src/lib/biomarkers.ts` is unchanged; screenshots 01 and 04 |
| States | Loading and empty | Pass | Suspense fallback; screenshot 03 |
| Permissions | Actions and viewer rules | N/A | Read only page |
| Health and data | Value, unit, date and source together | Pass | Date and source column kept |
| Accessibility | A1 text contrast | Pass after fix | Measured against the darkest pixel behind the glass at 320, 768, 1280 and 1920px: lowest is 4.56:1 (needs 4.5:1), including the opened category list on phones |
| Accessibility | A2 control boundaries | Pass | Select and secondary button outlines use the text colour |
| Accessibility | A4 to A6 status | Pass | StatusBadge unchanged; screenshot 07 in greyscale |
| Accessibility | A7 to A14 keyboard and focus | Pass | Native links, select and button; global focus ring. Category button tabbed live at 320px: opens with Enter, and focus returns to it after a choice. The rest checked in code |
| Accessibility | A15 to A19 structure | Pass | One h1, h2 for Categories, Summary and list; `aria-current` on category and state |
| Accessibility | A20 to A23 forms | Pass | State keeps a visible label |
| Accessibility | A27, A28 size and 320px | Pass | Category links are 36px tall; no sideways page scroll at 320px; screenshot 05 |
| Accessibility | axe | Pass | No violations on any page state, or on any of the 39 stories. axe can't judge text over artwork, hence the pixel check above |
| Accessibility | A30 to A32 charts | N/A | No charts |
| Copy | Error pattern | N/A | No error messages |
| Copy | Buttons | N/A | Labels unchanged |
| Audit | Events | N/A | Read only page |

## Fixed during review
1. The first sea green was too light over the strongest artwork. It is darker, and the glass is slightly more opaque.
2. The "In optimal range" badge ran past its tile at 1280px.
3. Table rows were very tall on tablets because the date column was squeezed.
4. The artwork markup was cut by about a third.
5. Below 1024px, nine category links came before the results. They now sit behind one "Categories" button that shows the current choice.
6. At 320px the state badges ran past their summary tiles. Each state is now a full-width row on phones.

## Still open (for the designer)
1. **Table at 320px** still scrolls sideways, as before this change.
2. **Links to a biomarker** lead to a page that does not exist until BL-2, as before this change.

## Knowledge-base gaps noticed
1. "Worth a closer look" is now a number in the headline, but no file defines it. It counts Above range, Below range and Borderline.
2. `information-architecture.md` still describes a "Biomarkers" title and a Category filter control.
