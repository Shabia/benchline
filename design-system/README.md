# Benchline design system

The design system is the visual contract for Benchline. People and agents build screens from it; they do not add styles around it.

## What is here

| Path | What it is |
| --- | --- |
| `tokens/tokens.json` | The single source of truth for colour, type, spacing, radius, shadow and status colours. |
| `tokens/tokens.css` | Generated from `tokens.json` by `npm run tokens`. Tailwind reads it. Do not edit by hand. |
| `components/` | Button, StatusBadge, Table, Card, Stepper, Dialog, EmptyState, Toast. Each has a `.stories.tsx` file. |
| `components/index.ts` | Public exports. Import from `@ds/components`. |

Run `npm run storybook` to browse every component and state, including the Foundations/Tokens page. The accessibility panel is on for every story.

## Tokens

`tokens.css` resets Tailwind's default palette, type scale, radii and shadows, so **only Benchline tokens exist as utility classes**. A class such as `bg-blue-500` or `text-[13px]` will not produce the intended style; that is deliberate.

| Token group | Tailwind usage |
| --- | --- |
| Surfaces | `bg-surface-page`, `bg-surface-raised`, `bg-surface-sunken` |
| Text | `text-fg-primary`, `text-fg-secondary`, `text-fg-muted`, `text-fg-inverse`, `text-fg-link` |
| Lines | `border-line-default`, `border-line-strong`, `border-line-input` |
| Brand | `bg-brand-default`, `bg-brand-subtle`, `text-brand-strong` |
| Danger | `bg-danger-default`, `bg-danger-subtle` |
| Status | `bg-status-<state>-bg`, `text-status-<state>-fg`, `border-status-<state>-border` for idle, running, calibration, error, offline, success |
| Type | `text-xs` to `text-2xl`; weights `font-regular`, `font-medium`, `font-semibold` |
| Spacing | 4px unit: `p-1` = 4px, `p-2` = 8px, `p-4` = 16px. Prefer even steps. |
| Radius | `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-full` |
| Shadow | `shadow-raised` (cards), `shadow-overlay` (dialogs, toasts) |

To change a token, edit `tokens.json`, run `npm run tokens`, and check Foundations/Tokens in Storybook. Status colour pairs must keep at least 4.5:1 contrast (fg on bg).

## Usage rules

1. **Use a component before writing markup.** If one of the eight components fits, use it. Page layout (flex, grid, gap, padding) with tokens is fine; new visual styles are not.
2. **Need something new? Propose it.** Describe the gap in the ticket's plan or PR under "Proposed design-system changes". Do not invent a one-off style in a feature.
3. **Status is never colour alone.** Always use `StatusBadge`, which pairs an icon with a text label.
4. **One primary Button per view or dialog.** Labels are verbs: "Start run", "Override QC check", never "OK" or "Submit".
5. **Tables are for lists of objects.** Give every Table a `caption`. Put links in cells; do not make whole rows clickable.
6. **Every list and panel has an empty state.** Use `EmptyState` with a plain title and a next step.
7. **Dialogs confirm consequences.** Use `role="alertdialog"` for overrides and irreversible actions, and say what will be recorded.
8. **Toasts are for passing feedback only.** Anything the user must act on goes in the page, not a toast.

## Components at a glance

| Component | Use for | Key states in Storybook |
| --- | --- | --- |
| Button | Every action | primary, secondary, ghost, danger, loading, disabled |
| StatusBadge | Instrument and check states | all states, greyscale check, custom label |
| Table | Instruments, runs, events | default, hidden caption, empty |
| Card | Grouping related content | default, with action, body only |
| Stepper | Multi-step flows | in progress, failed check, all complete |
| Dialog | Confirmations and overrides | confirmation, override with reason |
| EmptyState | Nothing to show | default, with action, title only |
| Toast | Passing feedback | info, success, error, dismissible |
