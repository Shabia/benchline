# Design system foundation

**Status: agreed on 29 December 2026.** Shabia first questioned why Tailwind stays, then agreed once that was explained (see [Discussion](#discussion)). What was agreed, and what is still open, is under [Decision](#decision).

## What Shabia asked

> Do we need Storybook? Yes or no? Or can we just create like a page with the design system on there? Instead of UI kit, it's just like the design system. And this is accessible by people, so they can look at it.

> Is Tailwind the right one to use, or are there other ones that we could use?

> We can declare colors in Tailwind, but we don't need to declare like 100 colors for the same thing. Like we need to keep it like concise as well.

## Claude's recommendations

| Question | Recommendation |
| --- | --- |
| Do we need Storybook? | No, not for this project. Use the page, and remove Storybook once the page shows every state and has its own accessibility check. |
| Is Tailwind the right base? | Yes, keep it. |
| Where do ready-made elements come from? | shadcn/ui, restyled with our colours. Claude first suggested it only for the controls we don't have yet. Shabia chose to use it wherever it has the component. |
| How do we keep colours concise? | Write each colour down once, give it named jobs, and add one only for a new job. About 20 colours could replace today's 51. |
| "UI kit" or "design system"? | "Design system". The folder already has that name. |

## Storybook or a page

Storybook isn't obsolete. [Version 11](https://storybook.js.org/blog/storybook-11/) came out on 1 December 2026, and much of it is about helping AI agents reuse components. It suits teams with many components or several products. We have 11 components and one designer.

| | Page in the app | Storybook |
| --- | --- | --- |
| Opening it | A normal link on the live site, including on a phone | Runs on a developer's computer. It could be published, but ours isn't |
| Reading it | Everything on one page, in plain words | One component state at a time, in a developer tool |
| Showing every state | Most, not all | Yes |
| Accessibility check | None yet, apart from colour contrast | Built in, but only when someone opens it. Ours isn't set up to run by itself |
| Helping AI agents | They read the README and the components | Has its own tools for this. Storybook's [own tests](https://storybook.js.org/blog/storybook-11/) found about 4% reuse mistakes with it and 8% without |
| Upkeep | One section for each component | A second set of examples, and six extra packages |

**What we would lose:** seeing each component alone in every state, and the built-in accessibility check. So the page needs these first:

1. The states it is missing: an empty table, a finished set of steps, an empty state with only a title, and the greyscale view.
2. An automated accessibility check that runs on the page. It would use axe, the checker Storybook uses. Storybook says axe finds [up to 57% of accessibility issues](https://storybook.js.org/docs/writing-tests/accessibility-testing), so the manual checks in [accessibility.md](../../knowledge-base/accessibility.md) stay.

**When to bring it back:** if a second product or team starts using these components.

## What Tailwind does and doesn't give us

Tailwind is a way of applying styles. It gives us short names for spacing, type, colour and layout, and it [builds the colour names from our own list](https://tailwindcss.com/docs/theme). It has no buttons, menus or date pickers.

The large set of ready-made elements is separate:

- **Tailwind Plus** is Tailwind's own paid set. It [closed to new customers](https://tailwindcss.com/blog/tailwind-is-joining-shopify) in September 2026, when the Tailwind team joined Shopify. Tailwind itself stays free and open source.
- **shadcn/ui** is a free set built on Tailwind. Its code is copied into our project, so we own it and can restyle it.

### If we use shadcn/ui, why keep Tailwind?

Because shadcn/ui is made with Tailwind. Tailwind is [part of installing it](https://ui.shadcn.com/docs/installation/manual), and its buttons and menus are written in Tailwind's class names. Skinning shadcn/ui means changing the colours, corners and type that Tailwind reads. So this is one choice, not two: choosing shadcn/ui includes Tailwind.

Dropping Tailwind would mean choosing a different library, such as Material UI, or Base UI with our own styling. We would also have to restyle every screen and component we have, because they use Tailwind too.

The remaining choice is how much of shadcn/ui to use:

- **Skin all of it** (Shabia's choice): replace our own buttons, cards, tables and dialogs with shadcn/ui's, in our colours. We get one consistent set, but we redo parts that already work.
- **Fill the gaps** (Claude's suggestion, not chosen): keep our 11 components and add shadcn/ui only for what we don't have. That is less work now, but the kit has two origins to keep consistent.

## The options for ready-made elements

| Option | What it is | Fit for Optimal |
| --- | --- | --- |
| **Build everything ourselves** | What we do now | Fine for buttons, cards and badges. Risky for menus, dropdowns and search fields, where keyboard and screen reader behaviour is hard to get right |
| **shadcn/ui** (recommended) | Styled components we copy in. The behaviour comes from [Base UI](https://base-ui.com/react/overview/about) by [default](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default) | Works with Tailwind, keeps our look, and has [instructions for AI agents](https://ui.shadcn.com/docs/skills). Left as it comes, it looks like many other sites |
| **Base UI on its own** | Behaviour with no styling | Same foundation as shadcn/ui, but we would write all the styling |
| **Material UI** | A full set with its own look and [its own styling system](https://mui.com/material-ui/integrations/tailwindcss/tailwindcss-v4/) | It can sit beside Tailwind, but we would run two styling systems and work against Google's look |

Chakra UI and Mantine are also full sets. Claude didn't compare them in detail.

**How we will use shadcn/ui:** the kit has two sections, as Shabia decided. The sorting below is Claude's, from [shadcn/ui's component list](https://ui.shadcn.com/docs/components).

| Section | What goes in it | From what we have today |
| --- | --- | --- |
| **Standard components** | shadcn/ui's, in our colours, corners and type | Button, Card, Table, Dialog, empty state and Toast are replaced. Dropdown and text area are added |
| **Optimal components** | Our own designs, for problems shadcn/ui doesn't solve | State badge (built on shadcn/ui's Badge), Stepper, glass panel, DNA artwork, category drawings, range bar, trend chart, contribution bar, and the small pieces that show values, trends and edits |

shadcn/ui also has a chart component. Ours stays for now, because it shows the reference and optimal ranges. Other shadcn/ui components are copied in when a screen needs them, so the kit stays concise. They use our colours and not shadcn/ui's, which come as [31 colour names](https://ui.shadcn.com/docs/theming) of their own.

## Keeping it concise

Today there are 61 colour names for 51 different colours. Eight greys and one red tint aren't used under those names.

### Rules

1. **Write each colour down once.** Jobs such as "link" or "field edge" point to it, so changing the green is one edit.
2. **A new colour needs a new job.** If an existing colour can do the job, use it.
3. **No lookalikes.** If two colours can't be told apart side by side, keep one.
4. **Show importance with size and weight first,** not another shade.
5. **One swatch for each colour** on the page, with its jobs listed underneath.
6. **Check it automatically.** The build fails if a colour is written twice or never used.

### What the set could look like

This is a starting point for BL-17, where Shabia chooses.

| Colour | Its jobs | What it replaces |
| --- | --- | --- |
| Main green `#00625E` | All text, links, main buttons, field edges, "In optimal range" | Three text greens, link, field edge, success green |
| Dark green `#004A47` | Pointing at a button, current step, behind dialogs | Two darker greens |
| Pale green `#DDF1EC` | Table headings, optimal range, "In optimal range" background | Two pale greens and a success tint |
| Line `#D6E6E3` | Dividers and edges | Two line greens |
| White `#FFFFFF` | Cards, words on buttons, glass | White listed under three names |
| Cream `#FCF9F4` | The page | Stays |
| Blue, amber, red and grey, each with a pale version | States. Blue is also the focus ring, red is also the danger button, and grey covers both "Stale" and "No recent data" | 18 state colours, the focus blue, three reds and eight greys |
| Five artwork colours | DNA ribbons only, with darker shades worked out from them | Ten artwork colours |

That makes 19. The main green as text passes the 4.5:1 contrast rule (A1) on white, cream and pale green. The lowest is 6.1:1.

**To check when we build it:** the range bar and charts use two pale greens and two line greens side by side, so they may need one extra shade or a pattern.

Fewer colours also make the dark theme simpler, because each colour needs only one dark version.

## What happens next

1. Rename the page to "Design system" while PR 12 is still open, and link to it from the footer so people can find it.
2. Fix the colours and write the rules into the design system README (BL-17).
3. Add the missing states and the accessibility check, then remove Storybook. This also changes accessibility.md, AGENTS.md and the BL-11 acceptance criteria, which mention it.
4. Go back to the dark theme (BL-11).
5. Replace our standard components with skinned shadcn/ui ones, and split the page into the two sections. Every screen that uses them is checked again, including accessibility.

## Discussion

**Shabia questioned keeping Tailwind** and held off accepting the recommendation:

> If we're using [shadcn/ui], why are we keeping Tailwind? We can just skin that. What's the justification here?

Shabia asked for a note that this is a discussion, and that they are "not taking your opinion right now because of this reason".

**What this showed:** Claude's first version listed Tailwind and shadcn/ui as separate recommendations and didn't explain that one is built on the other. That explanation is [now above](#if-we-use-shadcnui-why-keep-tailwind).

**How it was settled:** Claude explained that skinning shadcn/ui is done through Tailwind, so there is one system to look after. The alternative was a library that doesn't use Tailwind, which would mean restyling the existing screens. Shabia replied: "Okay, yeah, that's fine. Go ahead."

**Shabia then chose the structure,** going against Claude's suggestion to keep our own components and only fill the gaps:

> I think we should just skin whatever's in [shadcn/ui], and then we have like our own components. So a section for our uniquely designed components that solves our own problems. That's [shadcn/ui] doesn't have.

## Decision

Agreed by Shabia on 29 December 2026:

- A design system page in the app, in place of Storybook. Storybook goes once the page shows every state and has its own accessibility check.
- Tailwind stays, because shadcn/ui is made with it.
- If shadcn/ui has a component, we use it in our own skin.
- Our own components have a separate section, for problems shadcn/ui doesn't solve.

Shabia agreed to the first two by replying to the Tailwind explanation, which didn't mention Storybook. Claude read the reply as covering the whole recommendation. The last two are Shabia's own decision.

Still open: the final colours, which Shabia chooses in BL-17.
