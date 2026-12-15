import preview from "../../.storybook/preview";
import { StatusBadge, type Status } from "./StatusBadge";

const statuses: Status[] = ["idle", "running", "calibration", "error", "offline", "success"];

const meta = preview.meta({
  title: "Components/StatusBadge",
  component: StatusBadge,
  args: { status: "running" },
  argTypes: { status: { control: "select", options: statuses } },
});

export const Running = meta.story({});
export const CustomLabel = meta.story({ args: { status: "success", label: "QC passed" } });

/** Every instrument state. Each pairs an icon with a text label so it reads without colour. */
export const AllStates = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-2">
      {statuses.map((s) => (
        <StatusBadge key={s} status={s} />
      ))}
    </div>
  ),
});

/** Greyscale check: states must still be distinguishable with colour removed. */
export const Greyscale = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-2 grayscale">
      {statuses.map((s) => (
        <StatusBadge key={s} status={s} />
      ))}
    </div>
  ),
});
