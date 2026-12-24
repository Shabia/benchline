import type { SVGProps } from "react";

/**
 * Internal icon set for design-system components. Icons are decorative
 * (aria-hidden) because every component pairs them with a visible text label.
 */
type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export const PauseIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="8" cy="8" r="6" />
    <path d="M6.5 6v4M9.5 6v4" />
  </Base>
);
export const PlayIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="8" cy="8" r="6" />
    <path d="M7 5.8v4.4L10.3 8z" fill="currentColor" />
  </Base>
);
export const WrenchIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M10.5 2.5a3 3 0 0 0-3.2 4L2.5 11.3l2.2 2.2 4.8-4.8a3 3 0 0 0 4-3.2l-1.8 1.8-1.8-.4-.4-1.8z" />
  </Base>
);
export const AlertIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M8 2 1.8 13h12.4z" />
    <path d="M8 6.5v3M8 11.3v.2" />
  </Base>
);
export const OfflineIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M2 2l12 12" />
    <path d="M5.2 8.6a4 4 0 0 1 2-1M3 6.3a7 7 0 0 1 2.5-1.6M10.6 7.4a4 4 0 0 1 .2.2M12.9 6.3a7 7 0 0 0-3.4-1.8" />
    <circle cx="8" cy="12" r=".6" fill="currentColor" />
  </Base>
);
export const CheckIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 8.5l3 3 7-7" />
  </Base>
);
export const CheckCircleIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="8" cy="8" r="6" />
    <path d="M5.5 8.2l1.8 1.8 3.2-3.5" />
  </Base>
);
export const InfoIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="8" cy="8" r="6" />
    <path d="M8 7.3V11M8 5v.2" />
  </Base>
);
export const XIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 4l8 8M12 4l-8 8" />
  </Base>
);
export const SpinnerIcon = (p: IconProps) => (
  <Base {...p} className={["animate-spin", p.className].filter(Boolean).join(" ")}>
    <path d="M8 2a6 6 0 1 0 6 6" />
  </Base>
);
export const InboxIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M2 9h3.5l1 2h3l1-2H14M2 9l1.8-5.5h8.4L14 9v4H2z" />
  </Base>
);
export const ArrowUpIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M8 13V3M4 7l4-4 4 4" />
  </Base>
);
export const ArrowDownIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M8 3v10M4 9l4 4 4-4" />
  </Base>
);
export const ClockIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="8" cy="8" r="6" />
    <path d="M8 5v3.2l2 1.3" />
  </Base>
);
export const LinkBrokenIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M6.5 9.5 5 11a2 2 0 0 1-2.8-2.8L3.7 6.7M9.5 6.5 11 5a2 2 0 0 1 2.8 2.8l-1.5 1.5M2 2l12 12" />
  </Base>
);
export const ChevronDownIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 6l4 4 4-4" />
  </Base>
);
/** Product mark: one turn of a helix. */
export const HelixMark = (p: IconProps) => (
  <Base viewBox="0 0 28 28" width="28" height="28" strokeWidth="2" {...p}>
    <path d="M8 2.5C8 10 20 10 20 14S8 18 8 25.5M20 2.5C20 10 8 10 8 14S20 18 20 25.5M9.5 5.5h9M9.5 22.5h9M10 14h8" />
  </Base>
);
