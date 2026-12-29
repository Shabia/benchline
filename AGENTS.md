# Rules for agents working in this repo

These rules apply to every coding agent (Claude Code, OpenAI Codex or any other). `CLAUDE.md` imports this file, so there is one set of rules.

Optimal is a fictional personal biomarker and biological age app, and a **personal test project by Shabia** demonstrating an AI-native design workflow. You are a builder in that workflow. The designer is the quality gate: you propose and build, they review and decide.

## 1. Read before you build
Before planning any ticket, read in full:
- `knowledge-base/` (every file, and the changelog in its README)
- `design-system/README.md`, `design-system/tokens/tokens.json` and the components in `design-system/components/`
- The Next.js notes at the end of this file

If the ticket conflicts with the knowledge base, the knowledge base wins. Raise the conflict as an open question.

## 2. Use the design system, do not extend it silently
- Build UI only from `@ds/components` and token-based Tailwind classes (`bg-surface-raised`, `text-fg-muted`, `text-status-danger-fg`...). Tailwind's default palette is switched off on purpose.
- No arbitrary values (`text-[13px]`, `bg-[#fff]`, `p-[7px]`), no inline `style` for visual properties, no new CSS files.
- Layout utilities (flex, grid, gap, width, padding from the spacing scale) are fine.
- If you need a component, variant or token that does not exist, **do not invent it**. Use the closest existing option, and list the gap under "Proposed design-system changes" in the plan and the PR.

## 3. Follow the object model exactly
- Use only the states, labels, transitions and permissions in `knowledge-base/object-model.md`.
- Permission checks live in one place (`src/lib/permissions.ts`) and are derived from the permissions table. Do not scatter role checks in components.
- If the ticket needs something the object model does not define, stop and propose an object model change in the plan.

## 4. Meet accessibility and compliance
- Every rule in `knowledge-base/accessibility.md` (cite rule IDs such as A4 in the PR).
- Every rule in `knowledge-base/privacy-and-data.md`: any edit, share, export, deletion or failed import you build creates an audit event with who, when and why. Never ask for or store date of birth or age.
- Health claims stay within `knowledge-base/biomarker-reference.md` ("What it can and cannot claim"). Never diagnose or give medical advice.
- Copy follows `knowledge-base/content-guidelines.md`: British English, sentence case, exact state labels, error pattern, and no long dashes.

## 5. Ticket workflow
For every ticket (ID such as `BL-1`):

1. **Read** the ticket from Linear (or `docs/tickets/<id>/ticket.md` if Linear is unavailable) plus everything in section 1.
2. **Plan first, then build.** Create `docs/tickets/<id>/` containing:
   - `plan.md`: goal, scope and out of scope, knowledge-base rules that apply (with file and rule references), components to use, data needed, open questions, proposed design-system or object-model changes.
   - `user-flow.md`: a Mermaid `flowchart` of the user's path, including empty, error, offline and permission branches.
   - `diagram.md`: a Mermaid `stateDiagram-v2` or `erDiagram` for the entities and states this ticket touches.
   Commit these **before** writing feature code, so the reviewer can see the thinking separately from the build.
3. **Build** on a branch named after the ticket: `bl-1-biomarker-list` (lowercase ID plus a short slug). Mock data only, in `src/mocks/`. No backend.
4. **Self-review** with the ux-review checklist in `.claude/skills/ux-review/SKILL.md` (Claude Code loads it as a skill; other agents read and follow the file). Fix every failed item you can, and record the checklist in `docs/tickets/<id>/ux-review.md`.
5. **Check** `npm run typecheck`, `npm run lint` and `npm run build` all pass.
6. **Screenshots** of each key state (default, filtered, empty, error or stale data, owner and viewer where they differ) saved to `docs/tickets/<id>/screenshots/`.
7. **Open a pull request** to `main` using `.github/pull_request_template.md`. Title: `BL-1: <ticket title>`. Link the Linear ticket, and add the PR link back on the Linear ticket.
8. **Merge only when Shabia asks.** Never merge on your own initiative. The designer reviews, comments and approves every PR. After review, the designer records what changed in `docs/tickets/<id>/review.md`, including any knowledge-base updates.

**Design feedback:** when the designer says something isn't working, record it as a problem ticket and do not fix it yet. Follow `docs/design-review.md`.

**Process changes:** when the way we work changes, add an entry to `docs/process-journey.md` in the same pull request, saying what changed, why, what worked and what didn't. Never invent the designer's opinion.

## 6. Working alongside other agents
- One agent per ticket branch at a time. Pull before you start; do not push to a branch another agent is working on.
- Write rules into this file, not into tool-specific files, so every agent sees them.

## 7. Scope discipline
- Build what the ticket asks. Note anything extra as a follow-up in the PR, do not build it.
- Keep each PR to one ticket.
- Do not change `knowledge-base/` or `design-system/` in a feature PR, except where the designer has asked for it in review. Propose changes instead.

---

# Next.js notes

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
