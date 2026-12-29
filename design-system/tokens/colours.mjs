// How tokens.json points to its palette, and the rules that keep the palette small.
// Used by scripts/build-tokens.mjs, scripts/check-colours.mjs and the design system page.

/** {name}, {name}/70% (see-through) or {name}+15% (with 15% black). */
const REFERENCE = /\{([a-z-]+)\}(?:([/+])(\d+)%)?/g;

/** @param {object} group @returns {[string, any][]} */
const entries = (group) => Object.entries(group).filter(([k]) => !k.startsWith("$"));

/** @param {string} value Every palette colour a value points to. */
export const references = (value) => [...value.matchAll(REFERENCE)].map(([, name, change, percent]) => ({ name, change, percent: Number(percent) }));

/** @param {string} value */
export const toCss = (value) =>
  value.replace(REFERENCE, (_, name, change, percent) => {
    const colour = `var(--palette-${name})`;
    if (change === "/") return `color-mix(in srgb, ${colour} ${percent}%, transparent)`;
    if (change === "+") return `color-mix(in srgb, ${colour}, black ${percent}%)`;
    return colour;
  });

/** Every job in tokens.json that uses colour, as [name, value], such as ["fg-primary", "{green}"]. @param {any} tokens @returns {[string, string][]} */
export function jobs(tokens) {
  const nested = (group, prefix) => entries(group).flatMap(([a, values]) => entries(values).map(([b, v]) => [`${prefix}${a}-${b}`, v]));
  return [...nested(tokens.color, ""), ...nested(tokens.status, "status-"), ...entries(tokens.shadow).map(([k, v]) => [`shadow-${k}`, v])];
}

/** @param {string} hex */
const linear = (hex) =>
  [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });

/** Lightness, green to red, blue to yellow (OKLab), so distance is close to how different two colours look. @param {string} hex */
function oklab(hex) {
  const [r, g, b] = linear(hex);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

/** @param {string} a @param {string} b */
export const difference = (a, b) => {
  const [x, y] = [oklab(a), oklab(b)];
  return Math.hypot(...x.map((v, i) => v - y[i]));
};

// Pale colours sit closer together than strong ones, so they have their own limit. The limits
// catch the lookalikes the design system had before BL-17, such as #00625E beside #1F6662 or #376E6B.
const PALE = 0.9;
const APART = { pale: 0.035, strong: 0.06 };
/** The one pair allowed to be close: a white card on the cream page, which always has an edge or shadow. */
const allowed = new Set(["white cream"]);

/** @param {Record<string, string>} palette */
export function lookalikes(palette) {
  const colours = entries(palette);
  return colours.flatMap(([a, hexA], i) =>
    colours.slice(i + 1).flatMap(([b, hexB]) => {
      const pale = oklab(hexA)[0] > PALE && oklab(hexB)[0] > PALE;
      const close = difference(hexA, hexB) < (pale ? APART.pale : APART.strong);
      return close && !allowed.has(`${a} ${b}`) ? [[a, b]] : [];
    }),
  );
}

const HARD_CODED = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|\b(?:rgb|hsl|hwb|lab|lch|oklab|oklch)a?\(/i;

/**
 * Everything wrong with the colours, in words.
 * @param {any} tokens tokens.json
 * @param {{ path: string, text: string }[]} files Screens, components and CSS
 */
export function colourProblems(tokens, files) {
  const problems = lookalikes(tokens.palette).map(([a, b]) => `"${a}" and "${b}" look alike. Keep one and point both jobs to it.`);
  const palette = new Map(entries(tokens.palette));
  const all = jobs(tokens);

  for (const [name, hex] of palette) {
    if (!/^#[0-9A-F]{6}$/.test(hex)) problems.push(`"${name}" is ${hex}. Write palette colours as six capital digits, such as #00625E.`);
    if (!all.some(([, v]) => references(v).some((r) => r.name === name))) problems.push(`"${name}" has no job. Remove it from the palette.`);
  }
  for (const [job, value] of all) {
    const used = references(value);
    if (used.length === 0 || HARD_CODED.test(value)) problems.push(`"${job}" is ${value}. Point it to a palette colour.`);
    for (const { name } of used) if (!palette.has(name)) problems.push(`"${job}" points to "${name}", which isn't in the palette.`);
  }

  // Tailwind ignores a class it doesn't know, so a wrong name would only show as a missing colour.
  const names = new Set(all.map(([name]) => name).filter((n) => !n.startsWith("shadow-")));
  const groups = [...new Set([...names].map((n) => n.split("-")[0]))].join("|");
  const colourName = new RegExp(`(?:\\b(?:bg|text|fill|stroke|outline|ring|divide|from|to|via|decoration|accent|caret|border(?:-[trblxyse])?)|--color)-((?:${groups})-[a-z-]*[a-z])`, "g");
  const seen = new Set();
  for (const { path, text } of files) {
    text.split("\n").forEach((line, i) => {
      const where = `${path}:${i + 1}`;
      const hardCoded = line.match(HARD_CODED);
      if (hardCoded) problems.push(`${where} has a hard-coded colour (${hardCoded[0]}). Use a class such as text-fg-primary.`);
      for (const [, name] of line.matchAll(colourName)) {
        seen.add(name);
        if (!names.has(name)) problems.push(`${where} uses "${name}", which doesn't exist.`);
      }
    });
  }
  for (const name of names) if (!seen.has(name)) problems.push(`"${name}" isn't used by any screen or component. Remove it from tokens.json.`);
  return problems;
}
