# How our process evolved

This is the history of how Shabia (designer, product manager and reviewer) and Claude (the AI agent that builds) work together: where we started, each change we made, why we made it, and what worked and what didn't. For how we work today, read [AGENTS.md](../AGENTS.md) and [How design review works](design-review.md).

**How to read it:** the reasons come from what Shabia said at the time. Where Claude worked a reason out instead, it says so. "What worked" and "What didn't" list things that happened. Shabia's opinion has its own line, marked "To add" where they haven't given one.

**Decided 29 December:** a design system page replaces Storybook, and the kit has two sections: shadcn/ui's components in our own skin, and Optimal's own components. Shabia questioned why Tailwind was needed, then chose this structure over Claude's suggestion. [Read the options, discussion and decision](proposals/design-system-foundation.md).

## At a glance

| # | Date (2026) | What changed | Why | How it's going |
| --- | --- | --- | --- | --- |
| 0 | 15 December | Started with a written workflow | To see how far AI agents can go on real design work | Still the core of how we work |
| 1 | 16 December | Tickets moved into Linear, started by a chat message | To learn each step by doing it by hand | Works, but isn't automatic |
| 2 | 16 December | Review happens in the running app | Shabia wanted to see what was built | Used for every screen since |
| 3 | 16 December | New product, same workflow | Shabia didn't want a lab instrument app | The workflow carried over, the first screen didn't |
| 4 | 16 December | One set of rules for every AI agent | Shabia wanted to use Claude and Codex together | Not tested with Codex yet |
| 5 | 24 December | Choose a look from options before building it | Shabia asked for options | Took two rounds |
| 6 | 24 December | Claude merges when Shabia asks | Shabia asked for it | Worked, and it's now the written rule |
| 7 | 29 December | Every merge publishes a live site | To look at the app on a phone | Live |
| 8 | 29 December | Finish the basic app, then refine the UX | The pages worked, but the UX wasn't great | Basic app done, refinement not started |
| 9 | 29 December | Feedback becomes problem tickets, not instant fixes | To choose between solutions instead of taking the first one | Tickets written, no solutions chosen yet |
| 10 | 29 December | Each ticket is tagged by kind of problem | To tell UI, UX, product and engineering problems apart | Too early to say |

## Major issues we found

Problems big enough to change how we work. The entry for the change itself is added once we make it.

### The UI kit had no baseline: found 29 December

**What happened:** Claude built a page showing the whole UI kit ([PR 12](https://github.com/Shabia/benchline/pull/12)). It was the first time Shabia saw every colour together, and they called it "an absolute mess". Ten dark green swatches came from six colours, most of them hard to tell apart. The main green alone was written out four times under different names.

**Why it happened:** the kit had rules for using colours, but none for how many there should be or when a new one is justified. Shabia's view is that "there should be one color amongst them all that gets reused over and over". (The cause is Claude's reading.)

**What it affects:** the dark theme is paused, because it would copy the same problem.

**What happens next:** set baseline guidelines for the UI kit, then fix the colours. The problem is recorded as BL-17 (PLA-18 in Linear), and no solution has been chosen yet.

## 0. Where we started: 15 December

**The process:** a ticket goes in, and the agent reads the knowledge base and design system. It writes a plan, a user flow and a diagram before any code. Then it builds, checks its own work and opens a pull request. Shabia reviews it, and where the agent got something wrong, the rule gets fixed as well as the code.

**Why:** to test how far AI agents can go on product design, problem solving and UI craft while a designer steers.

**What worked**
- The design system, knowledge base, agent rules and first three tickets were all written on the first day.
- Planning first has held. Every ticket built so far has its plan committed before its code.

**What didn't**
- Claude couldn't reach Linear, so the first tickets were markdown files in this repo.
- The last step, where review improves the rules, hasn't happened yet. No ticket has a `review.md`, and the knowledge base hasn't changed since 16 December.

**Shabia's view:** To add.

## 1. Tickets in Linear, started by a chat message: 16 December

**What changed:** Shabia pasted the three tickets into Linear by hand. To start one, Shabia moves it to Todo and says so in chat. Claude then builds it and opens a pull request.

**Why:** Shabia was new to Linear and wanted to do it manually first, "because I just want to see how everything works".

**What worked**
- The first ticket went from Todo to an open pull request in about seven minutes.
- The same routine was used again for BL-1 (new version) and BL-2.

**What didn't**
- Moving a ticket doesn't start anything by itself. The chat message does.
- We looked at assigning tickets to a "Claude" user in Linear, with an hourly check to pick them up. It hasn't been set up.

**Shabia's view:** To add.

## 2. Review in the running app: 16 December

**What changed:** when a pull request is ready, Claude opens that version on Shabia's computer, so the review happens in the browser as well as on GitHub.

**Why:** when the first pull request was ready, Shabia asked how to see it in the browser, then asked for this every time: "run it on localhost so I can see it".

**What worked**
- Every screen built since has been opened this way.
- The most useful feedback so far, in change 9, came from Shabia using the pages. (This is Claude's reading.)

**What didn't**
- [PR 2](https://github.com/Shabia/benchline/pull/2) was mostly rules and tickets, so there was almost nothing to look at.

**Shabia's view:** To add.

## 3. New product, same workflow: 16 December

**What changed:** the app went from managing lab instruments to **Optimal**, a personal biomarker app. The workflow stayed the same. Claude wrote a [proposal](proposals/pivot-to-biomarkers.md) for Shabia to correct before anything was rebuilt.

**Why:** minutes after seeing the first real screen, Shabia said they didn't want the instruments and lab side. They wanted an app about a person and their biomarkers, which could later grow into biomarker mapping.

**What worked**
- The workflow, components and token structure carried over. The new BL-1 was ready for review about 20 minutes after Shabia asked for the change.
- Writing a proposal first caught a big problem early. It suggested a biological age method that uses a person's real age. Shabia ruled that out before anything was built.

**What didn't**
- The first screen was never used. [PR 1](https://github.com/Shabia/benchline/pull/1) was closed without merging and kept as a record.
- The knowledge base and all three tickets had to be rewritten.

**Shabia's view:** To add.

## 4. One set of rules for every AI agent: 16 December

**What changed:** the rules moved from a file only Claude reads into [AGENTS.md](../AGENTS.md), which other agents can read too.

**Why:** Shabia asked whether Claude and Codex could work on the same code.

**What worked**
- Claude has followed the shared file since then.

**What didn't**
- Nothing has gone wrong, but it hasn't been tested. Claude has done all the work so far.

**Shabia's view:** To add.

## 5. Choose a look from options before building it: 24 December

**What changed:** for the visual theme, Claude drew four mock-ups of the same page and Shabia picked one before the app was touched.

**Why:** Shabia had a website they liked the look of, didn't want its purple, and asked for "some options".

**What worked**
- Rejecting a mock-up was cheap, because nothing had been built yet.
- The second round worked. Claude studied the reference site properly and drew four new directions. Shabia chose "Ribbon", and it was built the same day in [PR 4](https://github.com/Shabia/benchline/pull/4).

**What didn't**
- Shabia rejected the whole first round. Claude couldn't open the reference site and worked from written descriptions of it. Shabia said the result didn't look "smooth and elegant".
- Choosing the look didn't settle the layout. On 29 December, Shabia found spacing and visual problems on the same page.
- The theme had no ticket until after it was merged, when BL-4 was added to record it.

**Shabia's view:** disliked round one, chose Ribbon in round two. Anything else: to add.

## 6. Claude merges when Shabia asks: 24 December

**What changed:** the rule was that Claude never merges. Shabia asked Claude to merge three waiting pull requests, so it did.

**Why:** Shabia said "Merge it, please". They didn't give a reason, but all three were waiting and each was built on the one before. The decision to merge is still Shabia's.

**What worked**
- All three went in, in the right order, with no conflicts.

**What didn't**
- The written rule still said "Never merge" until 29 December, so for five days it didn't match what we did. [AGENTS.md](../AGENTS.md) now says to merge only when Shabia asks.

**Shabia's view:** Claude should merge "only when Shabia asks".

## 7. Every merge publishes a live site: 29 December

**What changed:** the app is [live on the web](https://benchline-two.vercel.app), and merging to the main branch updates it.

**Why:** Shabia wanted to look at it on their phone.

**What worked**
- Pull requests now also get their own preview site.

**What didn't**
- Shabia asked on 25 December and it went live on 29 December. Publishing needed Shabia to sign in and confirm their identity, which Claude couldn't do for them.

**Shabia's view:** To add.

## 8. Finish the basic app, then refine the UX: 29 December

**What changed:** the plan was to review and merge each ticket before starting the next. Shabia chose to have BL-3 built before BL-2 was merged, and to treat the first three tickets as a proof of concept. The UX refinement comes after.

**Why:** Shabia looked at BL-2 and said it was fine, but "not great UX". They saw this stage as "something a developer would build", which then needs a designer's refinement.

**What worked**
- The basic app was finished the same day, and all three tickets are now merged.

**What didn't**
- BL-3 was built on top of BL-2, so merging it ([PR 7](https://github.com/Shabia/benchline/pull/7)) put it into BL-2's branch and not the live site. It took a second merge ([PR 5](https://github.com/Shabia/benchline/pull/5)) to publish both.
- An unanswered question carried over. BL-1 asked what "Borderline" means when a range has only one limit. BL-2 had to use the same guess.

**Shabia's view:** the pages work, but the UX needs refining. Anything else: to add.

## 9. Feedback becomes problem tickets, not instant fixes: 29 December

**What changed:** the first plan was for Claude to act on feedback straight away. Now Shabia says what isn't working, Claude records each problem as a ticket, and nothing is fixed yet. Later, Claude offers solutions and Shabia chooses. The steps are in [How design review works](design-review.md).

**Why:** Shabia wanted to work out "how does the reviewer interact with Claude to say this is not working". They wanted to describe the problem first, then judge which solution is likely to work.

**What worked**
- The first round produced six tickets, BL-5 to BL-10, without changing the app.
- Shabia's idea of a side panel was kept as an idea, not treated as the answer.

**What didn't**
- Some feedback was too general to act on. Shabia mentioned "various visual design issues with the summary", so Claude listed six guesses in BL-6 and asked. That question is still open.
- The second half, offering and choosing solutions, hasn't been tried yet.

**Shabia's view:** To add.

## 10. Each ticket is tagged by kind of problem: 29 December

**What changed:** every problem ticket gets one tag: UI, UI kit, UX, Product or Engineering.

**Why:** Shabia wanted to tell the kinds of problem apart, and wasn't sure how to define a product design problem. Claude suggested the definitions.

**What worked**
- All six tickets fitted a tag: two UI, two UX, one UI kit and one Engineering.

**What didn't**
- Nothing yet. Product hasn't been used, so that definition is untested.

**Shabia's view:** To add.

## Adding to this file

Add an entry whenever the way we work changes, in the same pull request as the change. Changes to the app itself don't belong here.

1. Add a row to the table and a section at the end, using the same headings.
2. Say why in Shabia's words where possible. If Claude worked the reason out, say so.
3. List only what actually happened. If it's too early to tell, say that.
4. Leave "Shabia's view" as "To add" until Shabia gives it.
5. When we learn how an earlier change turned out, update that entry too.
6. This repo is public, so leave out private details.
