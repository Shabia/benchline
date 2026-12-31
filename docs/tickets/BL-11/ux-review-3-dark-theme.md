# UX review: BL-11 part 3, Midnight dark theme
Reviewed: 30 Dec 2026 by the building agent (ux-review checklist)
Result: 17 pass, 0 fail, 5 N/A

| Area | Item | Result | Evidence or fix |
| --- | --- | --- | --- |
| Tokens | No arbitrary values, inline style or new CSS files | Pass | The theme rules are in the existing globals.css |
| Tokens | No hard-coded colours | Pass | `npm run check:colours` now checks both themes |
| Components | Built from `@ds/components` | Pass | No component has separate code for a theme |
| Components | New components listed | Pass | Switch, from shadcn/ui |
| States | Exact labels and priority order | Pass | Unchanged |
| States | Flow and diagram match | Pass | Device setting, choice, reload and a second tab all tried |
| Permissions | Actions, viewer rules | N/A | The same switch for everyone |
| Health and data | Claims, values, dates | N/A | Unchanged |
| Accessibility | A1 text contrast | Pass | Lowest in the dark is 6.4:1, and the minimum is 4.5:1. Text on glass is at least 6.9:1 over the brightest artwork colour |
| Accessibility | A2 edges and focus | Pass | 7.0:1 or more in the dark |
| Accessibility | A3 token pairs only | Pass | |
| Accessibility | A4 to A6 states and greyscale | Pass | Screenshot 17. Icons and words tell the states apart |
| Accessibility | A7 to A14 keyboard and focus | Pass | Tab and Space work the switch, and the focus ring shows |
| Accessibility | A15 to A19 structure | Pass | |
| Accessibility | A20 labels | Pass | "Dark theme" is always visible, and is announced as on or off |
| Accessibility | A27, A28 size and 320px | Pass | The switch row is 40px tall. Nothing in the header is cut off |
| Accessibility | A30 to A34 charts | Pass | Marker shapes still show what is outside the range |
| Accessibility | Automated check | Pass | axe: no violations on four pages, three widths and both themes, or with a dialog open in the dark |
| Copy | British English, sentence case, no long dashes | Pass | |
| Audit | Events | N/A | The theme is not health data |
| Audit | Edited values marked | N/A | Unchanged |
| Audit | Reasons required | N/A | |

## Fixed during review
1. Amber text and the yellow in the artwork were too alike, and so were the backgrounds of "In range" and "In optimal range". Both pairs are now further apart.
2. The contrast table scrolled sideways on mobile, where the keyboard couldn't reach it. It now fits.

## Still open (for the designer)
1. On a dark device, the switch shows "off" for a moment while the page loads. The page itself never flashes.
2. Someone who has used the switch can't go back to following their device, except by clearing the browser's saved data. A third option could be added.
3. A wide table with no links in it can't be scrolled by keyboard. No screen has one now, but the Table component should handle it.

## Knowledge-base gaps noticed
1. information-architecture.md doesn't list the theme switch in the header.
