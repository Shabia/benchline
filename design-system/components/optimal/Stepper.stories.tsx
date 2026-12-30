import preview from "../../../.storybook/preview";
import { Stepper } from "./Stepper";

const meta = preview.meta({
  title: "Components/Stepper",
  component: Stepper,
  args: {
    label: "Add results progress",
    steps: [
      { id: "upload", label: "Upload or enter", state: "complete" },
      { id: "match", label: "Match to biomarkers", state: "current" },
      { id: "review", label: "Review", state: "upcoming" },
      { id: "confirm", label: "Confirm", state: "upcoming" },
    ],
  },
});

export const InProgress = meta.story({});
export const MatchingProblem = meta.story({
  args: {
    steps: [
      { id: "upload", label: "Upload or enter", state: "complete" },
      { id: "match", label: "Match to biomarkers", state: "error" },
      { id: "review", label: "Review", state: "upcoming" },
      { id: "confirm", label: "Confirm", state: "upcoming" },
    ],
  },
});
export const AllComplete = meta.story({
  args: {
    steps: [
      { id: "upload", label: "Upload or enter", state: "complete" },
      { id: "match", label: "Match to biomarkers", state: "complete" },
      { id: "review", label: "Review", state: "complete" },
      { id: "confirm", label: "Confirm", state: "complete" },
    ],
  },
});
