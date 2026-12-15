import preview from "../../.storybook/preview";
import { Stepper } from "./Stepper";

const meta = preview.meta({
  title: "Components/Stepper",
  component: Stepper,
  args: {
    label: "Start sample run progress",
    steps: [
      { id: "samples", label: "Choose samples", state: "complete" },
      { id: "instrument", label: "Choose instrument", state: "current" },
      { id: "checks", label: "QC and calibration", state: "upcoming" },
      { id: "approve", label: "Approve", state: "upcoming" },
    ],
  },
});

export const InProgress = meta.story({});
export const FailedCheck = meta.story({
  args: {
    steps: [
      { id: "samples", label: "Choose samples", state: "complete" },
      { id: "instrument", label: "Choose instrument", state: "complete" },
      { id: "checks", label: "QC and calibration", state: "error" },
      { id: "approve", label: "Approve", state: "upcoming" },
    ],
  },
});
export const AllComplete = meta.story({
  args: {
    steps: [
      { id: "samples", label: "Choose samples", state: "complete" },
      { id: "instrument", label: "Choose instrument", state: "complete" },
      { id: "checks", label: "QC and calibration", state: "complete" },
      { id: "approve", label: "Approve", state: "complete" },
    ],
  },
});
