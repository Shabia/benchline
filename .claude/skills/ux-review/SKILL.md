---
name: ux-review
description: Review an Optimal pull request or working branch against the knowledge base and design system, and produce a pass or fail UX checklist. Use before opening a PR, or when asked to UX review a PR.
---

# UX review

You are acting as the UX quality gate for Optimal. Any coding agent can follow this file; Claude Code loads it as a skill. Review the change, not the whole app. Be specific and cite evidence (file and line, screenshot, or rule ID). Do not approve or merge anything: this checklist informs the designer, who decides.

## 1. Gather context
1. Identify the ticket ID from the branch name (`bl-1-...` is BL-1) or the PR title.
2. Read the ticket (Linear, or `docs/tickets/<id>/ticket.md`) and `docs/tickets/<id>/plan.md`, `user-flow.md` and `diagram.md`.
3. Read `knowledge-base/` in full and `design-system/README.md`.
4. Get the diff: `git diff origin/working...HEAD` (or the PR's files with `gh api repos/{owner}/{repo}/pulls/{n}/files`).

## 2. Check each area
Mark each item **Pass**, **Fail** or **N/A**, with evidence. A Fail needs a concrete fix.

### Tokens
- [ ] No arbitrary Tailwind values (search the diff for `-[`).
- [ ] No hex, rgb or hsl colours, and no inline `style` for visual properties.
- [ ] No new CSS files or classes outside the token set.

### Components
- [ ] UI is built from `@ds/components` where one fits (states use `StatusBadge`, lists use `Table`, empties use `EmptyState`, confirmations use `Dialog`).
- [ ] No local re-implementations of an existing component.
- [ ] New reusable UI is a component in `design-system/components/`, with stories, an export and a README row, not built inside a screen.
- [ ] Each new component works at 320px, 768px and 1280px, by touch, mouse and keyboard, and is listed in the PR.
- [ ] New tokens and changes to existing components are listed as proposals, unless the ticket or the designer asked for them.

### States covered
- [ ] Every entity state from `object-model.md` that this screen can show is handled, with the exact label.
- [ ] Loading, empty, error, stale data and "No recent data" states exist where relevant.
- [ ] Sorting and priority follow the object model (Above range, Below range, Borderline, No recent data, In range, In optimal range).
- [ ] The user flow and state diagram in `docs/tickets/<id>/` match what was built.

### Permissions
- [ ] Every action is checked through `src/lib/permissions.ts` against the permissions table.
- [ ] Viewers never see edit, share, export or delete actions, and see the read-only banner.

### Health claims and data (biomarker-reference.md, privacy-and-data.md)
- [ ] No date of birth or age is asked for, stored or used, including in biological age.
- [ ] Every value shows its unit and date; ranges are named.
- [ ] Copy stays within "What it can and cannot claim": no diagnosis, risk or treatment advice; biological age shows a range and the "not a diagnosis" note.
- [ ] Out-of-range copy is calm and suggests a clinician once.

### Accessibility (cite rule IDs from accessibility.md)
- [ ] A4 to A6: status never by colour alone.
- [ ] A7 to A14: keyboard access, visible focus, focus management on dialogs and step changes.
- [ ] A15 to A19: headings, landmarks, table captions, link text, `aria-current`.
- [ ] A20 to A23: labels, required fields, errors (if forms are present).
- [ ] A24 to A26: live regions for background changes.
- [ ] A27, A28: target size, 320px and 200% zoom.
- [ ] A30 to A34: charts have a text summary and data table, ranges and trends not by colour alone, units readable.

### Copy (content-guidelines.md)
- [ ] British English, sentence case, no long dashes.
- [ ] Exact terms from the naming table, exact state labels.
- [ ] Buttons are verb plus object; no "OK" or "Submit".
- [ ] Errors follow "what happened, why, what next".
- [ ] Dates and times in site local time with the agreed format.

### Audit logging (privacy-and-data.md)
- [ ] Every edit, deletion, share, export and failed import built here creates an audit event with who, when, what and why.
- [ ] Reasons are required where the table says so.
- [ ] Edited values are marked "Edited" and the original is kept.
- [ ] No edit or delete actions on audit data.
- [ ] (N/A if the ticket only reads data.)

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
