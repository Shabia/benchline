# Rules for agents working in this repo

These rules apply to every coding agent (Claude Code, OpenAI Codex or any other). `CLAUDE.md` imports this file, so there is one set of rules.

Optimal is a fictional personal biomarker and biological age app, and a **personal test project by Shabia** demonstrating an AI-native design workflow. You are a builder in that workflow. The designer is the quality gate: you propose and build, they review and decide.

## 1. Read before you build
Before planning any ticket, read in full:
- `knowledge-base/` (every file, and the changelog in its README)
- `design-system/README.md`, `design-system/tokens/tokens.json` and the components in `design-system/components/`
- The Next.js notes at the end of this file

If the ticket conflicts with the knowledge base, the knowledge base wins. Raise the conflict as an open question.

## 2. Use the UI kit, and add to it in the open

The UI kit is `design-system/`, shown at `/design-system` in the app and in Storybook. It is a living library: Shabia can change it at any time, and a change there carries through to every screen that uses it.

- Build UI only from `@ds/components` and token-based Tailwind classes (`bg-surface-raised`, `text-fg-muted`, `text-status-danger-fg`...). Tailwind's default palette is switched off on purpose.
- No arbitrary values (`text-[13px]`, `bg-[#fff]`, `p-[7px]`), no inline `style` for visual properties, no new CSS files.
- Layout utilities (flex, grid, gap, width, padding from the spacing scale) are fine.
- **Check shadcn/ui first.** If it has the component, add it in our look, following `design-system/README.md`. Design our own only for a problem shadcn/ui doesn't solve.
- **Both themes, one component.** Use token classes, never `dark:` classes, and check every new component in light and dark.
- **New reusable UI goes into the UI kit.** Use an existing component if one fits. If none does and the new piece could be used on another screen, build it as a component in `design-system/components/`, with its stories, export and a row in `design-system/README.md`. The screen imports it from `@ds/components`. Don't build it inside the screen.
- **Every new component works on mobile, tablet and desktop.** Check it at 320px, 768px and 1280px wide, by touch, mouse and keyboard. Add Storybook stories for the sizes where its layout changes.
- **Keep it general.** Name it for what it does, not the screen it came from, and pass content in as props.
- **Show it to Shabia.** Name new components in the plan before building, and list them under "New UI kit components" in the PR. Shabia approves them by reviewing that PR.
- **Propose, don't build,** new or changed tokens (colours, type, spacing) and changes to how an existing component looks or behaves, because they affect screens outside the ticket. List them under "Proposed design-system changes" in the plan and the PR.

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
### How tickets are picked up

Moving a BL ticket to **Todo** in Linear means "ready to start". Claude checks Linear every hour and starts it. Telling Claude in chat starts it straight away.

- **Shabia sets the order.** Only tickets in Todo are started, and the top one goes first. Agents can suggest an order but don't change it.
- **Dependencies come first.** If the top ticket needs something that isn't built yet, take the next one that can be built and tell Shabia why.
- **One at a time.** Start nothing while a BL ticket is In Progress or its pull request is waiting for Shabia's review. The next ticket can start once the last one is merged into `working`. It doesn't wait for a deployment.
- **Check nobody has started it.** The ticket must still be in Todo. Move it to In Progress before any other work.
- **Some tickets start with a choice.** For a design problem, offer solution options first and build only the one Shabia picks (see `docs/design-review.md`). If a ticket says Shabia chooses something before it is built, or has open questions that change what gets built, ask first.
- **Leave other tickets alone.** Only tickets with a BL number are picked up.
- **When it ends.** The ticket stays In Progress during review and moves to Done once Shabia approves it and it's merged into `working`. Done means approved, not live.

### How work ships

Shabia reviews on their own computer, and the live site is updated in one go.

- **`main` is the live site.** Every push to `main` deploys, so nothing goes into it until Shabia says to deploy.
- **`working` collects approved work.** Start every branch from the latest `working`, and open every pull request into `working`.
- **Review happens locally.** When a pull request is ready, its branch is opened on Shabia's computer. Don't rely on preview links.
- **Merge into `working` when Shabia approves the ticket.** This doesn't deploy anything.
- **Deploy when Shabia says so.** Open one pull request from `working` to `main` that lists the tickets in it, check that typecheck, lint, tests and build pass, and merge it with a merge commit. That is one deployment. Then bring `working` up to date with `main`.
- **Push when there is something to look at,** or to keep unfinished work safe before stopping, not after every commit.
- **Keep `vercel.json`.** It stops Vercel building any branch except `main`. A branch without it still creates a preview on every push, so merge `working` into older branches before pushing to them.

### Working on a ticket

For every ticket (ID such as `BL-1`):

1. **Read** the ticket from Linear (or `docs/tickets/<id>/ticket.md` if Linear is unavailable) plus everything in section 1.
2. **Plan first, then build.** Create `docs/tickets/<id>/` containing:
   - `plan.md`: goal, scope and out of scope, knowledge-base rules that apply (with file and rule references), components to use, new UI kit components, data needed, open questions, proposed design-system or object-model changes.
   - `user-flow.md`: a Mermaid `flowchart` of the user's path, including empty, error, offline and permission branches.
   - `diagram.md`: a Mermaid `stateDiagram-v2` or `erDiagram` for the entities and states this ticket touches.
   Commit these **before** writing feature code, so the reviewer can see the thinking separately from the build.
3. **Build** on a branch from `working`, named after the ticket: `bl-1-biomarker-list` (lowercase ID plus a short slug). Mock data only, in `src/mocks/`. No backend.
4. **Self-review** with the ux-review checklist in `.claude/skills/ux-review/SKILL.md` (Claude Code loads it as a skill; other agents read and follow the file). Fix every failed item you can, and record the checklist in `docs/tickets/<id>/ux-review.md`.
5. **Check** `npm run typecheck`, `npm run lint` and `npm run build` all pass.
6. **Screenshots** of each key state (default, filtered, empty, error or stale data, owner and viewer where they differ) saved to `docs/tickets/<id>/screenshots/`.
7. **Open a pull request** to `working` using `.github/pull_request_template.md`. Title: `BL-1: <ticket title>`. Link the Linear ticket, and add the PR link back on the Linear ticket.
8. **Merge only when Shabia asks.** Never merge on your own initiative, into `working` or `main`. Approving a ticket covers `working` only. Deploying is a separate yes. The designer reviews, comments and approves every PR. After review, the designer records what changed in `docs/tickets/<id>/review.md`, including any knowledge-base updates.

**Design feedback:** when the designer says something isn't working, record it as a problem ticket and do not fix it yet. Follow `docs/design-review.md`.

**Process changes:** when the way we work changes, add an entry to `docs/process-journey.md` in the same pull request, saying what changed, why, what worked and what didn't. Never invent the designer's opinion.

## 6. Working alongside other agents
- One agent per ticket branch at a time. Pull before you start; do not push to a branch another agent is working on.
- Write rules into this file, not into tool-specific files, so every agent sees them.

## 7. Scope discipline
- Build what the ticket asks. Note anything extra as a follow-up in the PR, do not build it.
- Keep each PR to one ticket.
- Do not change `knowledge-base/` or `design-system/` in a feature PR, except to add new components (section 2), where the ticket is about the UI kit, or where the designer has asked for it. Propose other changes instead.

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
