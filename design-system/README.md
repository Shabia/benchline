# Optimal design system

The design system is the visual contract for Optimal. People and agents build screens from it; they do not add styles around it.

## What is here

| Path | What it is |
| --- | --- |
| `tokens/tokens.json` | The single source of truth for colour, type, spacing, radius, shadow and status colours. |
| `tokens/tokens.css` | Generated from `tokens.json` by `npm run tokens`. Tailwind reads it. Do not edit by hand. |
| `components/` | Button, StatusBadge, Table, Card, Stepper, Dialog, EmptyState, Toast, GlassPanel, HelixArt, CategoryIcon. Each has a `.stories.tsx` file. |
| `components/index.ts` | Public exports. Import from `@ds/components`. |

Run `npm run storybook` to browse every component and state, including the Foundations/Tokens page. The accessibility panel is on for every story.

The same kit is on one page in the app, at `/ui-kit`. Use that page to see or share the whole kit, and Storybook to work on one component in every state. Both show the real tokens and components, so neither needs updating when a colour or component changes. When you add a component, add a section for it in `src/app/ui-kit/page.tsx`; when you add a colour, give it a plain name in `src/app/ui-kit/foundations.ts`.

## The look

Frosted glass over flowing DNA ribbons. One sea green carries all text, a large light headline opens the page, outlines are thin and controls are pills. Results always sit on solid white, so the artwork never competes with a value.

## Tokens

`tokens.css` resets Tailwind's default palette, type scale, radii and shadows, so **only Optimal tokens exist as utility classes**. A class such as `bg-blue-500` or `text-[13px]` will not produce the intended style; that is deliberate.

| Token group | Tailwind usage |
| --- | --- |
| Surfaces | `bg-surface-page`, `bg-surface-raised`, `bg-surface-sunken` |
| Text | `text-fg-primary`, `text-fg-secondary`, `text-fg-muted`, `text-fg-inverse`, `text-fg-link` |
| Lines | `border-line-default`, `border-line-strong`, `border-line-input` |
| Brand | `bg-brand-default`, `bg-brand-subtle`, `text-brand-strong` |
| Glass | `bg-glass-panel`, `bg-glass-card`, `bg-glass-tile`, `border-glass-edge`. Used by GlassPanel; text on glass is `text-fg-primary`, never `text-fg-muted`. |
| Artwork | `fill-art-*` (sea, mint, coral, sun, blush, each with a `-deep` shade). HelixArt and CategoryIcon only, never text, status or controls. |
| Danger | `bg-danger-default`, `bg-danger-subtle` |
| Status tones | `bg-status-<tone>-bg`, `text-status-<tone>-fg`, `border-status-<tone>-border` for success, info, warning, danger, neutral, inactive. Tones are named by meaning; StatusBadge maps domain states to them. |
| Type | `text-xs` to `text-3xl`, and `text-display` for the page headline; `font-sans` (Figtree), `font-serif` (Newsreader, one supporting line), `font-mono` (Geist Mono, buttons and small labels); weights `font-regular`, `font-medium`, `font-semibold` |
| Spacing | 4px unit: `p-1` = 4px, `p-2` = 8px, `p-4` = 16px. Prefer even steps. |
| Radius | `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-full` |
| Shadow | `shadow-raised` (cards), `shadow-overlay` (dialogs, toasts), `shadow-glass` (GlassPanel) |

To change a token, edit `tokens.json`, run `npm run tokens`, and check Foundations/Tokens in Storybook. Status colour pairs must keep at least 4.5:1 contrast (fg on bg).

## Usage rules

1. **Use a component before writing markup.** If one of the components fits, use it. Page layout (flex, grid, gap, padding) with tokens is fine; new visual styles are not.
2. **Need something new? Propose it.** Describe the gap in the ticket's plan or PR under "Proposed design-system changes". Do not invent a one-off style in a feature.
3. **Status is never colour alone.** Always use `StatusBadge`, which pairs an icon with a text label.
4. **One primary Button per view or dialog.** Labels are verbs: "Add results", "Revoke access", never "OK" or "Submit".
5. **Tables are for lists of objects.** Give every Table a `caption`. Put links in cells; do not make whole rows clickable.
6. **Every list and panel has an empty state.** Use `EmptyState` with a plain title and a next step.
7. **Dialogs confirm consequences.** Use `role="alertdialog"` for irreversible actions such as deleting data, and say what will be recorded.
8. **Toasts are for passing feedback only.** Anything the user must act on goes in the page, not a toast.
9. **Glass needs artwork behind it, and one window per page.** Put lists and long text on solid white inside the window.

## Components at a glance

| Component | Use for | Key states in Storybook |
| --- | --- | --- |
| Button | Every action | primary, secondary, ghost, danger, loading, disabled |
| StatusBadge | Biomarker and source states | biomarker states, source states, greyscale check |
| Table | Biomarkers, results, events | default, hidden caption, flush (inside a panel), empty |
| Card | Grouping related content | default, with action, body only |
| Stepper | Multi-step flows (Add results) | in progress, matching problem, all complete |
| Dialog | Confirmations and edits | confirmation, edit with reason |
| EmptyState | Nothing to show | default, with action, title only |
| Toast | Passing feedback | info, success, error, dismissible |
| GlassPanel | The page window, and a card on artwork | window, card |
| HelixArt | Decorative DNA ribbons | band, backdrop |
| CategoryIcon | A small drawing beside a category name | default, small, all categories |

## Proposed components (not built yet)

Agents propose these when a ticket needs them; the designer decides.

| Component | Why |
| --- | --- |
| RangeBar | Show a value on its reference and optimal range, with a text equivalent (A30, A32). |
| TrendChart | Value over time with range bands and a data table alternative (A30 to A33). |
| Stat | Headline numbers such as biological age and state counts. |
| Select | Standard filter dropdown matching Button height and focus. |
| Link, and Button with `href` | Navigation styled consistently; primary actions that navigate. |
