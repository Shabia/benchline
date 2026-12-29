import { contrast } from "@/lib/contrast";
import { jobs, references } from "@ds/tokens/colours.mjs";
import tokens from "@ds/tokens/tokens.json";

type PaletteName = Exclude<keyof typeof tokens.palette, "$description">;

/** What each job in tokens.json means, in plain words. A job with no entry shows under its own name. */
const jobWords: Record<string, string> = {
  "brand-default": "Buttons, field edges and the current page",
  "brand-dark": "A button or link being pointed at",
  "brand-light": "Optimal range, and behind artwork",
  "fg-primary": "All text and links",
  "fg-muted": "Units, dates and small notes",
  "fg-inverse": "Words on a filled button",
  "surface-page": "The page, and table headings",
  "surface-raised": "Cards, tables and dialogs",
  "surface-overlay": "Over the page when a dialog is open",
  "line-default": "Every line, card edge and chart range",
  "focus-ring": "Around the control the keyboard is on",
  "danger-default": "Buttons that remove something",
  "danger-dark": "A remove button being pointed at",
  "glass-fill": "Glass",
  "glass-edge": "Edge of the glass window",
  "art-sea": "DNA ribbons",
  "art-sea-deep": "Back of the green ribbon",
  "art-mint": "DNA ribbons",
  "art-mint-deep": "Back of the ribbon",
  "art-coral": "DNA ribbons",
  "art-coral-deep": "Back of the ribbon",
  "art-sun": "DNA ribbons",
  "art-sun-deep": "Back of the ribbon",
  "art-blush": "DNA ribbons",
  "art-blush-deep": "Back of the ribbon",
  "status-success-fg": "In optimal range, Up to date",
  "status-success-bg": "Behind In optimal range and Up to date",
  "status-info-fg": "In range",
  "status-info-bg": "Behind In range",
  "status-warning-fg": "Borderline",
  "status-warning-bg": "Behind Borderline",
  "status-danger-fg": "Above range, Below range, Needs reconnecting",
  "status-danger-bg": "Behind Above range, Below range and Needs reconnecting",
  "status-neutral-fg": "No recent data, Stale",
  "status-neutral-bg": "Behind No recent data and Stale",
  "shadow-raised": "Shadow under cards",
  "shadow-overlay": "Shadow under dialogs and messages",
  "shadow-glass": "Shadow and shine on glass",
};

export interface Colour {
  name: string;
  value: string;
  jobs: string[];
}

function colour(id: PaletteName, name: string): Colour {
  const words = jobs(tokens).flatMap(([job, value]) =>
    references(value)
      .filter((r) => r.name === id)
      .map(({ change, percent }) => {
        const shade = change === "+" ? ` (${percent}% darker)` : change === "/" && !job.startsWith("shadow-") ? ` (${100 - percent}% see-through)` : "";
        return `${jobWords[job] ?? job}${shade}`;
      }),
  );
  return { name, value: tokens.palette[id], jobs: [...new Set(words)] };
}

/** Typed by the token file, so a palette colour added there without a name here fails the type check. */
const names: Record<PaletteName, string> = {
  green: "Main green",
  "green-dark": "Dark green",
  "green-light": "Light green",
  "green-divider": "Divider green",
  grey: "Grey",
  white: "White",
  cream: "Cream",
  red: "Red",
  amber: "Amber",
  blue: "Blue",
  "red-light": "Light red",
  "amber-light": "Light amber",
  "blue-light": "Light blue",
  mint: "Mint",
  coral: "Coral",
  sun: "Sun",
  blush: "Blush",
};
export const colourCount = Object.keys(names).length;

const group = (title: string, note: string, ...ids: PaletteName[]) => ({ title, note, colours: ids.map((id) => colour(id, names[id])) });

export const colourGroups = [
  group("Greens", "One main green, one darker, one lighter, and one for lines.", "green", "green-dark", "green-light", "green-divider"),
  group("Grey, white and cream", "Quiet text and backgrounds.", "grey", "white", "cream"),
  group("Colours for states", "A state always has an icon and words as well.", "red", "amber", "blue", "red-light", "amber-light", "blue-light"),
  group("Colours for artwork", "Only for the DNA ribbons and the category drawings. Never for text, states or controls.", "mint", "coral", "sun", "blush"),
];

/** Also in design-system/README.md, for the people and agents who build with it. */
export const colourRules = [
  "Use a colour that is already here. Main green comes first.",
  "Add a colour only when it has a new job that none of these can do.",
  "If two colours are hard to tell apart side by side, keep one.",
  "Show what matters with size and weight before colour.",
  "Write each colour down once. Everything else points to it by name.",
];

const TEXT = 4.5;
const SHAPE = 3;
const { brand, danger, fg, focus, surface } = tokens.color;
/** The palette colour a solid job points to. */
const solid = (value: string) => tokens.palette[references(value)[0].name as PaletteName];

export interface ContrastCheck {
  use: string;
  /** The lowest contrast across every pair this use covers. */
  lowest: number;
  needs: number;
}

const check = (use: string, needs: number, colourUsed: string, backgrounds: string[]): ContrastCheck => ({
  use,
  needs,
  lowest: Math.min(...backgrounds.map((b) => contrast(solid(colourUsed), solid(b)))),
});
const backgrounds = [surface.page, surface.raised];
const { success, info, warning, danger: attention, neutral } = tokens.status;

export const contrastChecks: ContrastCheck[] = [
  check("Text and links", TEXT, fg.primary, [...backgrounds, brand.light]),
  check("Quiet text", TEXT, fg.muted, backgrounds),
  check("Words on a main button", TEXT, fg.inverse, [brand.default, brand.dark]),
  check("Words on a danger button", TEXT, fg.inverse, [danger.default]),
  check("In optimal range, Up to date", TEXT, success.fg, [success.bg]),
  check("In range", TEXT, info.fg, [info.bg]),
  check("Borderline", TEXT, warning.fg, [warning.bg]),
  check("Above range, Below range, Needs reconnecting", TEXT, attention.fg, [attention.bg]),
  check("No recent data, Stale", TEXT, neutral.fg, [neutral.bg]),
  check("Field and button edges", SHAPE, brand.default, backgrounds),
  check("Focus ring", SHAPE, focus.ring, [...backgrounds, brand.light]),
];
