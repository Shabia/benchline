import preview from "../../../.storybook/preview";
import { StatusBadge, type BiomarkerStatus, type SourceStatus, type Status } from "./StatusBadge";

const biomarker: BiomarkerStatus[] = ["above_range", "below_range", "borderline", "no_recent_data", "in_range", "optimal"];
const source: SourceStatus[] = ["synced", "stale", "failed"];
const all: Status[] = [...biomarker, ...source];

const meta = preview.meta({
  title: "Components/StatusBadge",
  component: StatusBadge,
  args: { status: "optimal" },
  argTypes: { status: { control: "select", options: all } },
});

export const Optimal = meta.story({});

/** Biomarker states in display priority order. Each pairs an icon with a text label. */
export const BiomarkerStates = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-2">
      {biomarker.map((s) => (
        <StatusBadge key={s} status={s} />
      ))}
    </div>
  ),
});

export const SourceStates = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-2">
      {source.map((s) => (
        <StatusBadge key={s} status={s} />
      ))}
    </div>
  ),
});

/** Greyscale check (A6): states must still be distinguishable with colour removed. */
export const Greyscale = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-2 grayscale">
      {all.map((s) => (
        <StatusBadge key={s} status={s} />
      ))}
    </div>
  ),
});
