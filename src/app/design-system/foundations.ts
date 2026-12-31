import { contrast } from "@/lib/contrast";
import type { Theme } from "@/lib/theme";
import { jobs, paletteIn, references } from "@ds/tokens/colours.mjs";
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
  "art-outline": "Outline of the artwork",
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
  /** The CSS variable, which changes with the theme. */
  swatch: string;
  light: string;
  dark: string;
  jobs: string[];
}

const palettes = { light: paletteIn(tokens, "light"), dark: paletteIn(tokens, "dark") };

function wordsIn(id: PaletteName, theme: Theme): string[] {
  return jobs(tokens, theme).flatMap(([job, value]) =>
    references(value)
      .filter((r) => r.name === id)
      .map(({ change, percent }) => {
        const shade = change === "+" ? ` (${percent}% darker)` : change === "/" && !job.startsWith("shadow-") ? ` (${100 - percent}% see-through)` : "";
        return `${jobWords[job] ?? job}${shade}`;
      }),
  );
}

function colour(id: PaletteName, name: string): Colour {
  const [light, dark] = [wordsIn(id, "light"), wordsIn(id, "dark")];
  const all = [...new Set([...light, ...dark])].map((words) => {
    if (!dark.includes(words)) return `${words}, light theme only`;
    return light.includes(words) ? words : `${words}, dark theme only`;
  });
  return { name, swatch: `var(--palette-${id})`, light: palettes.light[id], dark: palettes.dark[id], jobs: all };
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
  group("Greens", "One main green, one darker, one lighter, and one for lines. In the dark theme, main green turns pale so that it reads on navy.", "green", "green-dark", "green-light", "green-divider"),
  group("Grey, white and cream", "Quiet text and backgrounds. In the dark theme, white becomes navy and cream becomes the darkest colour.", "grey", "white", "cream"),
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

export interface ContrastCheck {
  use: string;
  /** The lowest contrast across every pair this use covers, in each theme. */
  light: number;
  dark: number;
  needs: number;
}

/** The colour a solid job has in one theme. */
function solid(job: string, theme: Theme): string {
  const value = new Map(jobs(tokens, theme)).get(job);
  if (!value) throw new Error(`No job called ${job}`);
  return palettes[theme][references(value)[0].name];
}

const check = (use: string, needs: number, colourUsed: string, on: string[]): ContrastCheck => {
  const lowest = (theme: Theme) => Math.min(...on.map((b) => contrast(solid(colourUsed, theme), solid(b, theme))));
  return { use, needs, light: lowest("light"), dark: lowest("dark") };
};
const backgrounds = ["surface-page", "surface-raised"];

export const contrastChecks: ContrastCheck[] = [
  check("Text and links", TEXT, "fg-primary", [...backgrounds, "brand-light"]),
  check("Quiet text", TEXT, "fg-muted", backgrounds),
  check("Words on a main button", TEXT, "fg-inverse", ["brand-default", "brand-dark"]),
  check("Words on a danger button", TEXT, "fg-inverse", ["danger-default"]),
  check("In optimal range, Up to date", TEXT, "status-success-fg", ["status-success-bg"]),
  check("In range", TEXT, "status-info-fg", ["status-info-bg"]),
  check("Borderline", TEXT, "status-warning-fg", ["status-warning-bg"]),
  check("Above range, Below range, Needs reconnecting", TEXT, "status-danger-fg", ["status-danger-bg"]),
  check("No recent data, Stale", TEXT, "status-neutral-fg", ["status-neutral-bg"]),
  check("Field and button edges", SHAPE, "brand-default", backgrounds),
  check("Focus ring", SHAPE, "focus-ring", [...backgrounds, "brand-light"]),
];
