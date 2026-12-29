# BL-11 Create the UI kit with light and dark themes

**Project:** Optimal · **Linear:** PLA-12 · **Tag:** UI kit
**Status:** Backlog
**Replaces:** BL-8 (PLA-9)

## Goal
One set of components with two themes, light and dark. A screen is built once and works in both. The kit is updated as the app grows, so this ticket sets up the first version and later tickets add to it.

## What Shabia said (29 December 2026)
> Start creating a UI kit. [...] we will actually update this as we go along, and we'd apply different theming. [...] I like the other one, the number 4 midnight as well, which is pretty decent, but it's not great. So let's work on 2 versions, same components, but different colors. So dark version, light version.

> When we start making new UI features that could go into the UI kit, you put into the UI kit [...] as a thing that could be used across all platforms, that mobile, desktop, and iPad. And all the components are made as a reusable component in the style library, and I can update the style library whenever I want.

## The two themes
- **Light:** Ribbon, the theme the app uses now.
- **Dark:** starts from option 4, Midnight, and needs improving before it is built.

## What Claude observed
- Midnight is only half dark. The summary tiles and the results table are still white, so they glare against the navy background.
- Its coloured line artwork is a different style from Ribbon's solid strands, so the two don't yet look like one product.
- The tokens have one set of colours and no dark values. Status badges, glass, artwork, shadows and the focus ring all need a dark version.
- Components already take their colours from tokens, so most of the work should be in the tokens and not in each component.

## Acceptance criteria
1. Shabia chooses the dark direction from two or three improved versions of Midnight before it is built.
2. Every colour token has a light and a dark value under the same name. No component has separate code for each theme.
3. All existing components work in both themes, and Storybook can switch between them.
4. The app has a theme switch in the header. It follows the device setting until the person chooses.
5. Text and status colours meet A1 to A3 in both themes, and every state is still clear in greyscale (A6).
6. The design system README says how to add a component to the kit, including checking both themes.
7. Every component in the kit works on mobile, tablet and desktop (320px, 768px and 1280px), and Storybook can show each size.
8. Reusable UI built outside the kit so far, such as RangeBar and TrendChart in `src/components/`, moves into the kit, and the screens use it from there.
9. Changing a token or component in the kit changes every screen that uses it, with no separate copies to update.

## Out of scope
- Fixing the layout problems in BL-5, BL-6 and BL-7.
- Components for the clinician view and patient app. Those tickets add what they need to the kit as they are built.

## Knowledge base
- [accessibility.md](../../../knowledge-base/accessibility.md): A1 to A6, A12
- [design-system/README.md](../../../design-system/README.md): "Results always sit on solid white" needs a dark equivalent

## Open questions
- Should the patient app and clinician view each open in a particular theme, or both follow the person's choice?
