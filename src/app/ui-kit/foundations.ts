import { contrast } from "@/lib/contrast";
import tokens from "@ds/tokens/tokens.json";

/**
 * Plain names and uses for the tokens in design-system/tokens/tokens.json. The colours themselves
 * always come from that file. A token with no entry here still shows, under its token name.
 */
type Description = { name: string; use: string };

const descriptions: Record<string, Description> = {
  "brand-default": { name: "Main", use: "Buttons and the current page" },
  "brand-hover": { name: "Main, darker", use: "A button being pointed at" },
  "brand-strong": { name: "Main, darkest", use: "The current step in a list of steps" },
  "brand-subtle": { name: "Tint", use: "Behind artwork and the optimal range" },
  "danger-default": { name: "Danger", use: "Buttons that remove something" },
  "danger-hover": { name: "Danger, darker", use: "A danger button being pointed at" },
  "danger-subtle": { name: "Danger tint", use: "Not used yet" },
  "focus-ring": { name: "Focus ring", use: "Around the control the keyboard is on" },
  "fg-primary": { name: "Text", use: "Headings and main text" },
  "fg-secondary": { name: "Supporting text", use: "Explanations and table headings" },
  "fg-muted": { name: "Quiet text", use: "Units, dates and small notes" },
  "fg-link": { name: "Link", use: "Links, always underlined in text" },
  "fg-inverse": { name: "Text on dark", use: "Words on a filled button" },
  "surface-page": { name: "Page", use: "Behind everything" },
  "surface-raised": { name: "Card", use: "Cards, tables and dialogs" },
  "surface-sunken": { name: "Inset", use: "Table headings and the reference range" },
  "surface-overlay": { name: "Overlay", use: "Over the page when a dialog is open" },
  "line-default": { name: "Divider", use: "Lines between things" },
  "line-strong": { name: "Divider, stronger", use: "Ranges and bars in charts" },
  "line-input": { name: "Field edge", use: "Around fields" },
  "glass-panel": { name: "Glass window", use: "The main window on each page" },
  "glass-card": { name: "Glass card", use: "A card on top of artwork" },
  "glass-tile": { name: "Glass tile", use: "Counts in the summary" },
  "glass-edge": { name: "Glass edge", use: "Around the glass window" },
  "glass-highlight": { name: "Glass highlight", use: "Around a glass card" },
  "art-sea": { name: "Sea", use: "DNA ribbons" },
  "art-sea-deep": { name: "Sea, deep", use: "Back of the ribbon" },
  "art-mint": { name: "Mint", use: "DNA ribbons" },
  "art-mint-deep": { name: "Mint, deep", use: "Back of the ribbon" },
  "art-coral": { name: "Coral", use: "DNA ribbons" },
  "art-coral-deep": { name: "Coral, deep", use: "Back of the ribbon" },
  "art-sun": { name: "Sun", use: "DNA ribbons" },
  "art-sun-deep": { name: "Sun, deep", use: "Back of the ribbon" },
  "art-blush": { name: "Blush", use: "DNA ribbons" },
  "art-blush-deep": { name: "Blush, deep", use: "Back of the ribbon" },
};

export interface Colour extends Description {
  token: string;
  value: string;
}

type Values = Record<string, string>;
const entries = (values: Values) => Object.entries(values).filter(([key]) => !key.startsWith("$"));

const order = Object.keys(descriptions);
const position = (token: string) => (order.includes(token) ? order.indexOf(token) : order.length);

/** In the order above, with anything not described yet at the end. */
function colours(...groups: (keyof typeof tokens.color)[]): Colour[] {
  return groups
    .flatMap((group) =>
      entries(tokens.color[group]).map(([key, value]) => {
        const token = `${group}-${key}`;
        return { token, value, ...(descriptions[token] ?? { name: token, use: "" }) };
      }),
    )
    .sort((a, b) => position(a.token) - position(b.token));
}

export const colourGroups: { title: string; note?: string; colours: Colour[] }[] = [
  { title: "Colour", colours: colours("brand", "fg", "surface", "line", "focus", "danger") },
  {
    title: "Colour for artwork",
    note: "Only for the DNA ribbons and the category drawings. Never for text, states or controls.",
    colours: colours("art"),
  },
  { title: "Colour for glass", note: "See-through whites and greens, shown here over the ribbon colours.", colours: colours("glass") },
];

const toneUses: Record<string, Description> = {
  success: { name: "Success", use: "In optimal range, Up to date" },
  info: { name: "Information", use: "In range" },
  warning: { name: "Caution", use: "Borderline" },
  danger: { name: "Attention", use: "Above range, Below range, Needs reconnecting" },
  neutral: { name: "Neutral", use: "No recent data" },
  inactive: { name: "Inactive", use: "Stale" },
};

export interface Tone extends Description {
  token: string;
  fg: string;
  bg: string;
  border: string;
}

export const tones: Tone[] = Object.entries(tokens.status).flatMap(([token, values]) =>
  typeof values === "string" ? [] : [{ token, ...values, ...(toneUses[token] ?? { name: token, use: "" }) }],
);

const TEXT = 4.5;
const SHAPE = 3;
const { brand, danger, fg, focus, line, surface } = tokens.color;
const solidSurfaces = [surface.page, surface.raised, surface.sunken];

export interface ContrastCheck {
  use: string;
  /** The lowest contrast across every pair this use covers. */
  lowest: number;
  needs: number;
}

const check = (use: string, needs: number, pairs: [string, string][]): ContrastCheck => ({
  use,
  needs,
  lowest: Math.min(...pairs.map(([a, b]) => contrast(a, b))),
});
const on = (colour: string, backgrounds: string[]) => backgrounds.map((b): [string, string] => [colour, b]);

export const contrastChecks: ContrastCheck[] = [
  check("Text", TEXT, on(fg.primary, [...solidSurfaces, brand.subtle])),
  check("Supporting text", TEXT, on(fg.secondary, solidSurfaces)),
  check("Quiet text", TEXT, on(fg.muted, solidSurfaces)),
  check("Links", TEXT, on(fg.link, [...solidSurfaces, brand.subtle])),
  check("Words on a main button", TEXT, on(fg.inverse, [brand.default, brand.hover])),
  check("Words on a danger button", TEXT, on(fg.inverse, [danger.default, danger.hover])),
  ...tones.map((t) => check(`State badge: ${t.name.toLowerCase()}`, TEXT, [[t.fg, t.bg]])),
  check("Field and button edges", SHAPE, [...on(line.input, [surface.raised, surface.page]), ...on(brand.default, [surface.raised, surface.page])]),
  check("Focus ring", SHAPE, on(focus.ring, solidSurfaces)),
];
