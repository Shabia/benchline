# UX review: BL-1 Instrument list with states, site filter and health summary
Reviewed: 16 Dec 2026 by the building agent (ux-review skill), before opening the PR
Result: 24 pass, 0 fail, 7 N/A (3 fails found on the first pass, all fixed)

| Area | Item | Result | Evidence or fix |
| --- | --- | --- | --- |
| Tokens | No arbitrary values | Pass | Only `aria-[current=...]` state variants in the diff; no `-[` values |
| Tokens | No hex, rgb, hsl or inline style | Pass | `git diff main...HEAD -- src` has none |
| Tokens | No new CSS | Pass | No CSS files added |
| Components | Built from `@ds/components` | Pass | StatusBadge, Table, Card, EmptyState, Button |
| Components | No local re-implementations | Pass | Filters use native `select` (no DS Select exists); link styling is a shared class string, not a component copy |
| Components | Gaps proposed, not invented | Pass | plan.md lists Select, Link, InlineAlert, Stat; Button link variant added below |
| States | Every Instrument state, exact labels | Pass | `stateLabels` in `src/lib/instruments.ts`; screenshot 01 shows all five |
| States | Loading, empty, offline states | Pass | Suspense fallback "Loading instruments"; screenshot 03 (empty); screenshot 04 (offline site) |
| States | Error state of the page itself | N/A | Mock data cannot fail to load |
| States | Priority sort | Pass | `sortByPriority`; screenshot 01 order Error, Offline, Needs calibration, Running, Idle |
| States | Flow and diagram match the build | Pass | Count links, filters, empty and offline branches all built as drawn |
| Permissions | Actions via `permissions.ts` | Pass | Start sample run gated by `can(role, "run.prepare")` |
| Permissions | Unavailable actions explained | Pass | Start sample run disabled with "Coming soon" (see open question) |
| Permissions | No actions on Offline instruments | N/A | The list has no per-instrument actions |
| Permissions | Non-overridable checks | N/A | No checks on this page |
| Accessibility | A4 to A6 colour alone | Pass | StatusBadge everywhere; summary reads "1 Error"; screenshot 06 in greyscale |
| Accessibility | A7 to A14 keyboard and focus | Pass | Native links, selects and buttons only, no `tabindex`; skip link first; global focus ring. Checked in code, not by live tabbing |
| Accessibility | A15 to A19 structure | Pass | One h1; h2 "Fleet health" and visually hidden "Instrument list"; table caption; instrument names as row headers and link text; `aria-current` on nav and selected count |
| Accessibility | A20 to A23 forms | Pass | Visible labels "Site" and "State"; filters apply on button press, not on change (no change of context on input) |
| Accessibility | A24 to A26 live regions | Pass | Result count is `role="status"` |
| Accessibility | A27 target size | Pass | Controls 40px tall; table links meet the 24px spacing exception |
| Accessibility | A28 320px and zoom | Pass after fix | **Fail 1:** header text overlapped at 320px. **Fail 2:** "Needs calibration" badge overflowed its summary tile at 320px. **Fail 3:** nav underline crossed the user name on narrow screens. Fixed with wrapping header, single-column summary on small screens, and smaller nav padding. Screenshot 05 |
| Copy | British English, sentence case, no long dashes | Pass | Checked all strings |
| Copy | Exact terms and labels | Pass | Instrument, Site, Run; exact state labels |
| Copy | Button labels | Pass | "Apply filters", "Start sample run", "Clear filters" |
| Copy | Error pattern | N/A | No error messages on this page |
| Copy | Dates and times in site local time | Pass | "03:05 Boston time", "10:02 Basel time"; relative times with absolute in `title` |
| Audit | State changes create events | N/A | Read only page |
| Audit | Reasons, overrides, edits | N/A | Read only page |
| Audit | Synced later | N/A | No events shown |
| Copy | Offline wording | Pass | Matches content-guidelines.md offline pattern |

## Fixed during review
1. Header wraps on narrow screens instead of overlapping (A28).
2. Health summary switches to one column with count and badge side by side under 640px (A28).
3. Navigation underline no longer crosses the user name on narrow screens (A28).
4. "Calibration due in 4 days" was off by one (rounded up). Now rounds down: "in 3 days".

## Still open (for the designer)
1. **Start sample run is a disabled button with "Coming soon".** It should be a link to `/runs/new`, but Button has no link variant and changing the design system is out of scope. Proposal: add `href` support to Button before BL-3.
2. **Table scrolls sideways at 320px.** Allowed by A28, but the Details column is the most useful one and is off screen. A stacked card layout for small screens would need a design-system decision.
3. **Relative times are rounded** ("1 h ago" for 85 minutes). Fine for a glance; precise time is in the tooltip, which is not reachable by keyboard. Consider showing absolute time on focus or in BL-2.
4. Open questions 1 to 4 in plan.md.

## Knowledge-base gaps noticed
1. **Disabled actions for unbuilt features.** The knowledge base covers permission-based disabling but not "not available yet". Suggest a rule or simply never shipping placeholder actions.
2. **Navigation actions styled as buttons.** design-system/README.md says Button is "the only way to trigger an action" and accessibility.md A16 says navigation uses links. Primary actions that navigate ("Start sample run") fall between the two rules.
3. **Fault description** is not in the object model. Added as `faultMessage` on mock data and proposed in diagram.md.
4. **Relative time thresholds** (when to switch from minutes to hours, rounding) are not defined.
5. **Offline: heartbeat versus site.** The object model treats both as Offline. The list words them differently ("No signal since..." versus "Site offline"). A rule for that wording would help.
