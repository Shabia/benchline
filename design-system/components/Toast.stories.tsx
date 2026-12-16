import preview from "../../.storybook/preview";
import { Toast } from "./Toast";

const meta = preview.meta({
  title: "Components/Toast",
  component: Toast,
  args: { title: "12 results added", description: "Your biological age estimate has been updated." },
});

export const Info = meta.story({ args: { tone: "info", title: "Biomarkers refreshed", description: undefined } });
export const Success = meta.story({ args: { tone: "success" } });
export const ErrorTone = meta.story({
  args: {
    tone: "error",
    title: "Results couldn't be saved",
    description: "An unexpected error stopped the import. Nothing was changed. Try again.",
  },
});
export const Dismissible = meta.story({ args: { tone: "success", onDismiss: () => {} } });
