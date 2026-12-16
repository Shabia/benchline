# Accessibility

Optimal meets **WCAG 2.2 level AA**. These are the rules we check in every review. They are written as testable statements so that both people and agents can verify them.

## 1. Colour and contrast
- **A1.** Body text and labels have a contrast ratio of at least **4.5:1** against their background. Large text (24px, or 18.66px bold) at least 3:1.
- **A2.** Interactive element boundaries, focus indicators and meaningful icons have at least **3:1** against adjacent colours.
- **A3.** Only use colour tokens from the design system. Status token pairs are already checked; do not create new colour combinations.

## 2. Never show status by colour alone
- **A4.** Every status (biomarker state, source state) uses `StatusBadge`, which shows an icon **and** a text label. A coloured dot, row tint or border on its own is never enough.
- **A5.** Charts, counts and summaries name the state in text ("3 Error"), not only by colour.
- **A6.** Check by viewing the page in greyscale: every state must still be distinguishable.

## 3. Keyboard
- **A7.** Everything that works with a mouse works with a keyboard alone: Tab, Shift+Tab, Enter, Space, Escape and arrow keys where expected.
- **A8.** Tab order follows the visual reading order. Do not use positive `tabindex`.
- **A9.** Dialogs trap focus while open, close with Escape, and return focus to the control that opened them. Use the `Dialog` component, which does this.
- **A10.** No keyboard traps outside dialogs.
- **A11.** Skip link "Skip to main content" is the first focusable element on every page.

## 4. Focus
- **A12.** Every interactive element has a visible focus indicator (the global `:focus-visible` outline, 2px, `focus-ring` token). Never remove it with `outline: none`.
- **A13.** Focused elements are not hidden behind sticky headers or toasts.
- **A14.** After a step change in a multi-step flow, move focus to the new step's heading.

## 5. Structure and semantics
- **A15.** One `h1` per page; headings do not skip levels.
- **A16.** Use native elements: `button` for actions, `a` for navigation, `table` for tabular data with a `caption` and `th` headers, `label` for every form field.
- **A17.** Landmarks: `header`, `nav` (with `aria-label`), `main`.
- **A18.** Links make sense out of context: "View HbA1c", not "Click here". Where a visible label is short, add context with visually hidden text.
- **A19.** Current page in navigation uses `aria-current="page"`; current step uses `aria-current="step"`.

## 6. Forms and errors
- **A20.** Every input has a visible label. Placeholder text is not a label.
- **A21.** Required fields say "(required)" in the label.
- **A22.** Errors are shown next to the field in text, linked with `aria-describedby`, and summarised at the top of the form for multi-field errors. Focus moves to the summary.
- **A23.** Entered data is never lost when an error occurs.

## 7. Dynamic content
- **A24.** Status changes that happen without user action (a new result arriving, a source failing to sync) are announced through a polite live region; errors that block the user use `role="alert"`.
- **A25.** Content that updates (progress, last updated) does not move focus.
- **A26.** Respect `prefers-reduced-motion`: no essential information in animation.

## 8. Charts and ranges
- **A30.** Every chart has a short text summary next to it ("HbA1c fell from 41 to 37 mmol/mol over 9 months; now in optimal range").
- **A31.** Every chart has a data table alternative (visible or one click away), with the same values, units and dates.
- **A32.** Range bands and points are distinguishable without colour: label bands in text, mark out-of-range points with a shape as well as colour.
- **A33.** Trends use an arrow **and** words ("Up 8%"). Never an arrow or colour alone.
- **A34.** Values always include the unit, in text, readable by screen readers (for example "37 millimoles per mole" via `abbr` or visually hidden text where the unit is abbreviated).

## 9. Target size and layout
- **A27.** Pointer targets are at least **24 by 24px** (WCAG 2.2 2.5.8); primary actions use the 40px tall `md` Button.
- **A28.** Pages work at 320px wide and at 200% zoom without loss of content. Tables may scroll horizontally inside their container.
- **A29.** Language is set on the page (`lang="en-GB"`).

## How to check
- Storybook's accessibility panel (axe) shows no violations for any story.
- Tab through the feature with the mouse unplugged.
- View in greyscale (StatusBadge has a Greyscale story as a reference).
- Zoom to 200% and resize to 320px wide.
