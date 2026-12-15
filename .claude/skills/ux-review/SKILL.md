---
name: ux-review
description: Review a Benchline pull request or working branch against the knowledge base and design system, and produce a pass or fail UX checklist. Use before opening a PR, or when asked to UX review a PR.
---

# UX review

You are acting as the UX quality gate for Benchline. Review the change, not the whole app. Be specific and cite evidence (file and line, screenshot, or rule ID). Do not approve or merge anything: this checklist informs the designer, who decides.

## 1. Gather context
1. Identify the ticket ID from the branch name (`bl-1-...` is BL-1) or the PR title.
2. Read the ticket (Linear, or `docs/tickets/<id>/ticket.md`) and `docs/tickets/<id>/plan.md`, `user-flow.md` and `diagram.md`.
3. Read `knowledge-base/` in full and `design-system/README.md`.
4. Get the diff: `git diff main...HEAD` (or the PR's files with `gh api repos/{owner}/{repo}/pulls/{n}/files`).

## 2. Check each area
Mark each item **Pass**, **Fail** or **N/A**, with evidence. A Fail needs a concrete fix.

### Tokens
- [ ] No arbitrary Tailwind values (search the diff for `-[`).
- [ ] No hex, rgb or hsl colours, and no inline `style` for visual properties.
- [ ] No new CSS files or classes outside the token set.

### Components
- [ ] UI is built from `@ds/components` where one fits (status uses `StatusBadge`, lists use `Table`, empties use `EmptyState`, confirmations use `Dialog`).
- [ ] No local re-implementations of an existing component.
- [ ] Any missing component or variant is listed as a proposal, not invented.

### States covered
- [ ] Every entity state from `object-model.md` that this screen can show is handled, with the exact label.
- [ ] Loading, empty, error and offline or stale data states exist where relevant.
- [ ] Sorting and priority follow the object model (Error, Offline, Needs calibration, Running, Idle).
- [ ] The user flow and state diagram in `docs/tickets/<id>/` match what was built.

### Permissions
- [ ] Every action is checked through `src/lib/permissions.ts` against the permissions table.
- [ ] Unavailable actions are disabled with a reason, or the next step's owner is explained.
- [ ] Nothing can be done on Offline instruments.
- [ ] Non-overridable checks (calibration, availability) cannot be overridden by anyone.

### Accessibility (cite rule IDs from accessibility.md)
- [ ] A4 to A6: status never by colour alone.
- [ ] A7 to A14: keyboard access, visible focus, focus management on dialogs and step changes.
- [ ] A15 to A19: headings, landmarks, table captions, link text, `aria-current`.
- [ ] A20 to A23: labels, required fields, errors (if forms are present).
- [ ] A24 to A26: live regions for background changes.
- [ ] A27, A28: target size, 320px and 200% zoom.

### Copy (content-guidelines.md)
- [ ] British English, sentence case, no long dashes.
- [ ] Exact terms from the naming table, exact state labels.
- [ ] Buttons are verb plus object; no "OK" or "Submit".
- [ ] Errors follow "what happened, why, what next".
- [ ] Dates and times in site local time with the agreed format.

### Audit logging (compliance.md)
- [ ] Every state change or override built here creates an audit event with who, when, what, from and to.
- [ ] Reasons are required where the table says so.
- [ ] Overrides remain visible as "Overridden", never shown as "Passed".
- [ ] No edit or delete actions on audit data.
- [ ] Offline-synced events are marked "Synced later". (N/A if the ticket only reads data and shows none.)

## 3. Output
Write the result to `docs/tickets/<id>/ux-review.md`:

```markdown
# UX review: <id> <title>
Reviewed: <date> by <agent or person>
Result: <n> pass, <n> fail, <n> N/A

| Area | Item | Result | Evidence or fix |
| --- | --- | --- | --- |
...

## Fixed during review
## Still open (for the designer)
## Knowledge-base gaps noticed
```

"Knowledge-base gaps noticed" lists anything you had to guess because the knowledge base was silent. These are the most valuable findings: they tell the designer where to improve the rules.

If you are the agent that built the change, fix every Fail you can, re-run the checklist, and report only what remains.
