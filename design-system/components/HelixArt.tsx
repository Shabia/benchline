import type { ReactNode } from "react";
import { cn } from "./cn";

/** A double helix along a straight axis, drawn as two flat ribbons with rungs between them. */
interface Helix {
  from: [number, number];
  to: [number, number];
  amplitude: number;
  /** Length of one full turn. */
  turn: number;
  /** Ribbon width where it faces the viewer. */
  width: number;
  phase: number;
  /** Front and back fill for each strand. */
  strands: [[string, string], [string, string]];
}

const sea: [string, string] = ["fill-art-sea", "fill-art-sea-deep"];
const mint: [string, string] = ["fill-art-mint", "fill-art-mint-deep"];
const coral: [string, string] = ["fill-art-coral", "fill-art-coral-deep"];
const sun: [string, string] = ["fill-art-sun", "fill-art-sun-deep"];
const blush: [string, string] = ["fill-art-blush", "fill-art-blush-deep"];
const rungFills = [sea[0], mint[0], coral[0], sun[0], blush[0]];

const n = (v: number) => String(Math.round(v * 10) / 10);
const STEPS = 16;

function HelixShape({ from, to, amplitude, turn, width, phase, strands }: Helix) {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const degrees = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  const back: ReactNode[] = [];
  const front: ReactNode[] = [];
  // One path per colour keeps the markup small.
  const rungs = rungFills.map(() => "");

  strands.forEach(([frontFill, backFill], s) => {
    const offset = phase + s * Math.PI;
    const angle = (x: number) => (2 * Math.PI * x) / turn + offset;
    // Each half turn is one piece, so it can pass in front of or behind the rungs.
    const shift = (offset / (2 * Math.PI)) * turn;
    const first = Math.floor((2 * shift) / turn - 0.5);
    for (let h = first; ; h++) {
      const start = (h + 0.5) * (turn / 2) - shift;
      if (start >= length) break;
      const a = Math.max(0, start);
      const b = Math.min(length, start + turn / 2);
      if (b - a < 2) continue;
      const xs = Array.from({ length: STEPS + 1 }, (_, i) => a + ((b - a) * i) / STEPS);
      const edge = (side: 1 | -1) =>
        xs.map((x) => {
          const half = (width * (0.42 + 0.58 * Math.abs(Math.cos(angle(x))))) / 2;
          return `${n(x)} ${n(amplitude * Math.sin(angle(x)) + side * half)}`;
        });
      const facing = Math.cos(angle((a + b) / 2)) > 0;
      (facing ? front : back).push(
        <path key={`${s}-${h}`} d={`M${[...edge(-1), ...edge(1).reverse()].join("L")}Z`} className={facing ? frontFill : backFill} />,
      );
    }
  });

  for (let i = 0, x = turn / 22; x < length; i++, x += turn / 13) {
    const reach = Math.abs(amplitude * Math.sin((2 * Math.PI * x) / turn + phase));
    if (reach <= amplitude * 0.3) continue;
    const h = reach - width * 0.18;
    const w = width * 0.26;
    const left = `M${n(x - w / 2)} `;
    rungs[i % 5] += `${left}0v${n(-h)}h${n(w)}v${n(h)}z`;
    rungs[(i + 2) % 5] += `${left}0v${n(h)}h${n(w)}v${n(-h)}z`;
  }

  return (
    <g transform={`translate(${from.map(n).join(" ")}) rotate(${n(degrees)})`}>
      {back}
      {rungs.map((d, i) => (
        <path key={rungFills[i]} d={d} className={rungFills[i]} />
      ))}
      {front}
    </g>
  );
}

/** Coordinates are in px around a 1280px wide page; the ribbons run on past it for wide screens. */
const backdrop: Helix[] = [
  { from: [520, 205], to: [1880, -30], amplitude: 56, turn: 270, width: 38, phase: 0.6, strands: [coral, blush] },
  { from: [-560, 740], to: [1880, 56], amplitude: 84, turn: 400, width: 54, phase: 0, strands: [sea, mint] },
  { from: [-600, -231], to: [180, 611], amplitude: 46, turn: 230, width: 30, phase: 1.2, strands: [sun, mint] },
];

const band: Helix[] = [
  { from: [-40, 60], to: [1060, 30], amplitude: 40, turn: 240, width: 26, phase: 2.1, strands: [blush, sun] },
  { from: [-60, 150], to: [1080, 180], amplitude: 78, turn: 380, width: 50, phase: 0.4, strands: [sea, mint] },
];

export interface HelixArtProps {
  /** "backdrop" sits behind a whole GlassPanel window; "band" fills a strip inside it. */
  variant: "backdrop" | "band";
  className?: string;
}

/**
 * The Optimal artwork: DNA as flowing ribbons. Decorative, so hidden from
 * screen readers. The parent must be positioned (relative) and clip overflow.
 */
export function HelixArt({ variant, className }: HelixArtProps) {
  const isBand = variant === "band";
  return (
    <svg
      viewBox={isBand ? "0 0 1000 250" : "0 0 1280 760"}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={cn(
        "pointer-events-none absolute stroke-brand-default",
        isBand ? "inset-0 h-full w-full bg-brand-subtle" : "left-1/2 h-190 w-320 max-w-none -translate-x-1/2 overflow-visible",
        className,
      )}
      strokeWidth="1.2"
      strokeLinejoin="round"
    >
      {(isBand ? band : backdrop).map((helix, i) => (
        <HelixShape key={i} {...helix} />
      ))}
    </svg>
  );
}
