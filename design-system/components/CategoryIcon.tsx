import type { ReactNode } from "react";
import { cn } from "./cn";

/** Biomarker categories from knowledge-base/object-model.md. */
export type CategoryIconName =
  | "metabolic"
  | "lipids"
  | "inflammation"
  | "blood_count"
  | "liver"
  | "kidney"
  | "cardiovascular"
  | "vitamins_minerals"
  | "hormones";

const ring = (count: number, radius: number) =>
  Array.from({ length: count }, (_, i) => {
    const a = (2 * Math.PI * i) / count;
    return { cx: (radius * Math.cos(a)).toFixed(1), cy: (radius * Math.sin(a)).toFixed(1) };
  });

const hexagon = "M0 -5.6L4.8 -2.8V2.8L0 5.6L-4.8 2.8V-2.8Z";

const drawings: Record<CategoryIconName, ReactNode> = {
  // Fused sugar rings
  metabolic: (
    <>
      <path d={hexagon} transform="translate(-4.8 -4)" className="fill-art-sea" />
      <path d={hexagon} transform="translate(4.8 -4)" className="fill-art-coral" />
      <path d={hexagon} transform="translate(0 4.4)" className="fill-art-sun" />
    </>
  ),
  // Lipoprotein particle
  lipids: (
    <>
      <circle r="9" className="fill-art-mint" />
      {ring(12, 10).map((p) => (
        <circle key={`${p.cx} ${p.cy}`} {...p} r="2.4" className="fill-art-sun" />
      ))}
      <circle r="4" className="fill-art-blush" />
    </>
  ),
  // Antibody
  inflammation: (
    <>
      <path d="M0 11V0L-7 -8M0 0L7 -8" fill="none" strokeWidth="6.4" />
      <path d="M0 11V0L-7 -8M0 0L7 -8" fill="none" strokeWidth="4" className="stroke-art-mint" />
    </>
  ),
  // Red blood cell
  blood_count: (
    <>
      <circle r="12" className="fill-art-coral" />
      <ellipse cx="0.8" cy="0.8" rx="6.4" ry="5.8" className="fill-brand-subtle" />
    </>
  ),
  // Liver lobule, seen in section
  liver: (
    <>
      <circle r="12" className="fill-art-mint" />
      <circle r="9" className="fill-surface-raised" />
      <circle r="6" className="fill-art-sea" />
      <circle r="2.6" className="fill-art-sun" />
    </>
  ),
  kidney: (
    <>
      <path d="M-3 -11C5 -14 12 -7 11 1C10 9 3 13 -3 11C-9 9 -7 4 -4 1C-2 -1 -9 -2 -9 -5C-9 -8 -6 -10 -3 -11Z" className="fill-art-coral" />
      <path d="M2 -6C7 -5 7 4 2 6" fill="none" />
    </>
  ),
  // Pulse
  cardiovascular: (
    <>
      <circle r="12" className="fill-art-blush" />
      <path d="M-12 0H-5L-2 -6L2 6L5 0H12" fill="none" strokeWidth="1.8" />
    </>
  ),
  // Capsule
  vitamins_minerals: (
    <g transform="rotate(-35)">
      <rect x="-12" y="-6" width="24" height="12" rx="6" className="fill-art-sun" />
      <path d="M0 -6H-6A6 6 0 0 0 -6 6H0Z" className="fill-art-sea" />
    </g>
  ),
  // Messenger molecules
  hormones: (
    <>
      <path d="M-7 5L0 -5L8 3" fill="none" strokeWidth="1.8" />
      <circle cx="-7" cy="5" r="4.6" className="fill-art-blush" />
      <circle cx="0" cy="-5" r="5.4" className="fill-art-sun" />
      <circle cx="8" cy="3" r="4" className="fill-art-sea" />
    </>
  ),
};

export interface CategoryIconProps {
  category: CategoryIconName;
  size?: "sm" | "md";
  className?: string;
}

/** Small drawing for a biomarker category. Decorative: always show the category name in text nearby. */
export function CategoryIcon({ category, size = "md", className }: CategoryIconProps) {
  return (
    <svg
      viewBox="-18 -18 36 36"
      aria-hidden="true"
      focusable="false"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "shrink-0 bg-brand-subtle stroke-brand-default",
        size === "sm" ? "h-6 w-6 rounded-md" : "h-9 w-9 rounded-lg",
        className,
      )}
    >
      {drawings[category]}
    </svg>
  );
}
