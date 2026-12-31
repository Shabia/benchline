# BL-17 plan: three greens, and rules that keep it that way

**Linear:** PLA-18 · **Tag:** UI kit · **Status:** in progress

## Goal
Shabia, 29 December 2026:

> There should be a main one, a darker version of that one, and a lighter version of that one. And maybe that divider stronger, that's fine as well. Quiet text may be fine, so work that out. I just don't want code slop that's repeated 100 million times with 100 hexes for similar colors.

One main green, one clearly darker, one clearly lighter, reused everywhere. Every hex is written once, and a check stops lookalikes coming back.

## The colours: 17 instead of 51

| Colour | Hex | Its jobs |
| --- | --- | --- |
| Main green | `#00625E` | Text, links, buttons, field edges, "In optimal range" |
| Dark green | `#003330` | A button being pointed at, behind dialogs, backs of ribbons |
| Light green | `#DDF1EC` | Optimal range, behind artwork, "In optimal range" background |
| Divider green | `#9CC4C0` | Every line and edge. This was "Divider, stronger" |
| Grey | `#5E6260` | Quiet text, "No recent data", "Stale" |
| White, cream | `#FFFFFF`, `#FCF9F4` | Cards and glass; the page |
| Red, amber, blue | `#B42318`, `#8A4B00`, `#1D4ED8` | States. Red is also the danger button, blue is also the focus ring |
| Light red, light amber, light blue | `#FBDCD8`, `#FCE9C4`, `#DCE7FC` | Behind the state of the same colour |
| Mint, coral, sun, blush | unchanged | DNA ribbons and category drawings only |

Choices made while working it out:
- **The old darker greens were too close to the main one** to tell apart, so the new dark green is darker than either.
- **Quiet text stays, but as a grey.** As a green it looked like the main one. The same grey is needed for "No recent data" and "Stale", so it isn't there for one job only.
- **Supporting text uses the main green.** It had its own near-identical green.
- **The light red, amber and blue are a little stronger** than before, because the old ones were hard to tell from each other and from the cream page.
- **Shades are worked out, not picked.** The backs of the ribbons, the danger button when pointed at and see-through glass are calculated from a colour in this list.

## Scope
- `tokens.json`: a `palette` that holds every hex once, and jobs that point to it. Names that did the same job are removed.
- All components and screens move to the remaining names.
- `scripts/check-colours.mjs`: stops the build when a colour is a lookalike, unused, hard-coded, or named but not defined.
- The page is renamed "Design system" at `/design-system`, as agreed on 29 December. It shows one swatch for each colour, with its jobs, and the colour rules.

**Out of scope:** the dark theme (BL-11), replacing components with shadcn/ui ones, removing Storybook, layout changes.

## Knowledge-base rules that apply
- accessibility.md A1 to A3 (contrast), A4 to A6 (states never by colour alone), A27, A28, A30 to A33 (charts).
- content-guidelines.md: British English, sentence case, exact state labels.
- AGENTS.md section 2: no arbitrary values, inline style or new CSS files.

## Design-system changes
This ticket is the design-system change, asked for by Shabia. Removed names: `fg-secondary`, `fg-link`, `surface-sunken`, `line-strong`, `line-input`, `brand-strong`, `danger-subtle`, all of `neutral`, the `inactive` tone, state borders, and two of three glass fills. Renamed: `brand-hover` to `brand-dark`, `brand-subtle` to `brand-light`.

## Open questions
None that block the build. Shabia reviews the result on their computer.
