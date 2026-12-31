# Optimal design system

The design system is the visual contract for Optimal. People and agents build screens from it; they do not add styles around it. It is the UI kit: a living library that grows with the app. Shabia can change it at any time, and every screen that uses it follows.

## What is here

| Path | What it is |
| --- | --- |
| `tokens/tokens.json` | The single source of truth for colour, type, spacing, radius, shadow and status colours. |
| `tokens/colours.mjs` | How jobs point to the palette, and the colour check. Tested in `src/lib/colours.test.ts`. |
| `tokens/tokens.css` | Generated from `tokens.json` by `npm run tokens`. Tailwind reads it. Do not edit by hand. |
| `components/ui/` | The parts from shadcn/ui, changed to our colours, corners and type. |
| `components/standard/` | Standard components, put together from those parts so that captions, labels and focus are always right. |
| `components/optimal/` | Our own components, for problems shadcn/ui doesn't solve. |
| `components/index.ts` | Public exports. Import from `@ds/components`. |

Run `npm run storybook` to browse every component and state, including the Foundations/Tokens page. The accessibility panel is on for every story.

The design system is also one page in the app, at `/design-system`. Use that page to see or share all of it, and Storybook to work on one component in every state. Both show the real tokens and components, so neither needs updating when a colour or component changes. When you add a component, add a section for it in `src/app/design-system/page.tsx`; when a colour gets a new job, describe the job in `src/app/design-system/foundations.ts`.

## The look

Frosted glass over flowing DNA ribbons. One sea green carries all text, a large light headline opens the page, outlines are thin and controls are pills. Results always sit on a solid card (white in the light theme, navy in the dark), so the artwork never competes with a value.

## Colour rules

Optimal has 17 colours. They are in `palette` in `tokens.json`, and each hex is written there once. The dark values are in `dark.palette`.

1. **Use a colour that is already here.** Main green comes first: it does all text, links, buttons and field edges.
2. **Add a colour only when it has a new job** that none of these can do, and only when the designer approves it.
3. **If two colours are hard to tell apart side by side, keep one.**
4. **Show what matters with size and weight before colour.**
5. **Write each colour down once.** Everything else is a job that points to it by name: `{green}`. For see-through use `{white}/78%`, and for a darker shade use `{coral}+15%`. Never pick a new hex for a shade.

| Green | Jobs |
| --- | --- |
| Main, `green` | Text, links, buttons, field edges, "In optimal range" |
| Dark, `green-dark` | A button or link being pointed at, behind dialogs, back of the green ribbon |
| Light, `green-light` | Optimal range, behind artwork, behind "In optimal range" |
| Divider, `green-divider` | Every line and card edge, ranges and bars in charts |

`npm run check:colours` runs before every build. It fails, and names the file or colour, when:
- two palette colours look alike (measured in OKLab; white on cream is the one allowed pair)
- the dark theme breaks one of these rules, or repeats a light value it doesn't need to
- a palette colour has no job, or a job isn't used by any screen or component
- a colour value is written anywhere except the palette
- a class names a colour that doesn't exist, which Tailwind would silently ignore

## Light and dark

Optimal has two themes: Ribbon (light) and Midnight (dark). They use the same components and the same colour names.

- **In a component, name the job and never the theme.** `bg-surface-raised` is white in the light theme and navy in the dark. There are no `dark:` classes.
- **Colour names describe the light theme.** In the dark, `green` is pale mint, `white` is the navy card and `cream` is the page.
- **To change a dark colour,** edit `dark.palette`. If a job needs a different colour in the dark, add it to `dark.jobs`. Only list what differs.
- **Follow the device first.** The Dark theme switch in the header remembers the person's choice in their browser (`src/lib/theme.ts`).

Check every new component in both themes: use the switch at the top of `/design-system`, or the Theme control in Storybook. Look for text that is hard to read, edges that disappear and states that look alike in greyscale.

## Tokens

`tokens.css` resets Tailwind's default palette, type scale, radii and shadows, so **only Optimal tokens exist as utility classes**. A class such as `bg-blue-500` or `text-[13px]` will not produce the intended style; that is deliberate.

| Token group | Tailwind usage |
| --- | --- |
| Surfaces | `bg-surface-page` (cream, also table headings), `bg-surface-raised` (white) |
| Text | `text-fg-primary` (all text and links), `text-fg-muted` (units, dates, small notes), `text-fg-inverse` (on a filled button) |
| Lines | `border-line-default`. Fields and secondary buttons use `border-brand-default`. |
| Brand | `bg-brand-default`, `bg-brand-dark`, `bg-brand-light` |
| Glass | `bg-glass-fill`, `border-glass-edge`. Used by GlassPanel; text on glass is `text-fg-primary`, never `text-fg-muted`. |
| Artwork | `fill-art-*` (sea, mint, coral, sun, blush, each with a `-deep` shade). `stroke-art-outline` is the thin line around each shape. HelixArt and CategoryIcon only, never text, status or controls. |
| Danger | `bg-danger-default`, `hover:bg-danger-dark` |
| Status tones | `bg-status-<tone>-bg`, `text-status-<tone>-fg` for success, info, warning, danger, neutral. Tones are named by meaning; StatusBadge maps domain states to them. |
| Type | `text-xs` to `text-3xl`, and `text-display` for the page headline; `font-sans` (Figtree), `font-serif` (Newsreader, one supporting line), `font-mono` (Geist Mono, buttons and small labels); weights `font-regular`, `font-medium`, `font-semibold` |
| Spacing | 4px unit: `p-1` = 4px, `p-2` = 8px, `p-4` = 16px. Prefer even steps. |
| Radius | `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-full` |
| Shadow | `shadow-raised` (cards), `shadow-overlay` (dialogs, toasts), `shadow-glass` (GlassPanel) |

To change a token, edit `tokens.json`, run `npm run tokens`, and check the contrast table at `/design-system`. Status colour pairs must keep at least 4.5:1 contrast (fg on bg).

## Usage rules

1. **Use a component before writing markup.** If one of the components fits, use it. Page layout (flex, grid, gap, padding) with tokens is fine; new visual styles are not.
2. **Need something new? Add it here, not in the screen.** New UI that could be reused becomes a component in this kit, working on mobile, tablet and desktop, and is listed in the PR for Shabia to review. New tokens and changes to existing components are proposed first. The full rule is in [AGENTS.md](../AGENTS.md), section 2.
3. **Status is never colour alone.** Always use `StatusBadge`, which pairs an icon with a text label.
4. **One primary Button per view or dialog.** Labels are verbs: "Add results", "Revoke access", never "OK" or "Submit".
5. **Tables are for lists of objects.** Give every Table a `caption`. Put links in cells; do not make whole rows clickable.
6. **Every list and panel has an empty state.** Use `EmptyState` with a plain title and a next step.
7. **Dialogs confirm consequences.** Use `role="alertdialog"` for irreversible actions such as deleting data, and say what will be recorded.
8. **Toasts are for passing feedback only.** Anything the user must act on goes in the page, not a toast.
9. **Glass needs artwork behind it, and one window per page.** Put lists and long text on a solid card inside the window.

## Two kinds of component

**Standard components** come from [shadcn/ui](https://ui.shadcn.com/docs/components), in our look. Screens import them from `@ds/components`.

| Component | Use for | Key states |
| --- | --- | --- |
| Button | Every action | primary, secondary, ghost, danger, loading, disabled |
| Card | Grouping related content | default, with action, body only |
| Table | Biomarkers, results, events | default, hidden caption, flush (inside a panel), empty |
| Dialog | Confirmations and edits | confirmation, edit with reason |
| Dropdown | Choosing one option from a short list | closed, open, disabled |
| TextBox | Longer text, such as a reason | default, hint, error, required |
| Switch | Turning one setting on or off straight away | off, on, disabled |
| EmptyState | Nothing to show | default, with action, title only |
| Toast | Passing feedback. Put `Toaster` on the page once, then call `showToast` | information, success, error (stays until dismissed) |
| Badge | A small label. For states, use StatusBadge | five tones |

**Optimal components** are our own designs.

| Component | Use for |
| --- | --- |
| StatusBadge | Biomarker and source states, built on Badge |
| Stepper | Multi-step flows (Add results) |
| GlassPanel | The page window, and a card on artwork |
| HelixArt | Decorative DNA ribbons |
| CategoryIcon | A small drawing beside a category name |
| RangeBar, TrendChart, ContributionBar | Results on their ranges, over time, and their effect on an estimate. Always with the same values in words |
| Value, TrendText, EditedMark | A value with its unit, a trend in words, and the mark on an edited result |

### Adding a component from shadcn/ui

Check shadcn/ui before designing your own. Add one only when a screen needs it.

1. Run `npx shadcn@latest add <name>`. It uses `components.json` and puts the file in `components/ui/`. Don't let it replace a file that is already there.
2. Change its colours to ours. shadcn/ui's own names, such as `bg-primary` and `text-muted-foreground`, don't exist here.
3. Change `import { cn } from "cn"` to our `../cn`, and use our icons. Our `cn` only joins names, so don't pass two classes that set the same thing.
4. Remove square-bracket values and `dark:` classes. The one exception is how toasts stack and swipe.
5. Remove `outline-none`, so our focus ring shows.
6. Add a section to the design system page, and check it in both themes.

## Components we expect to need

These gaps came up in earlier tickets. RangeBar and TrendChart exist in `src/components/` and move here in BL-11. The next ticket that needs one of the others adds it.

| Component | Why |
| --- | --- |
| Stat | Headline numbers such as biological age and state counts. |
| Link, and Button with `href` | Navigation styled consistently; primary actions that navigate. |
