import preview from "../../.storybook/preview";
import { Toast } from "./Toast";

const meta = preview.meta({
  title: "Components/Toast",
  component: Toast,
  args: { title: "Run R-1042 started", description: "You will be notified when it finishes." },
});

export const Info = meta.story({ args: { tone: "info", title: "Instrument list refreshed", description: undefined } });
export const Success = meta.story({ args: { tone: "success" } });
export const ErrorTone = meta.story({
  args: {
    tone: "error",
    title: "Run could not start",
    description: "Sequencer Bay 2 went offline. Your selection has been saved. Try again or choose another instrument.",
  },
});
export const Dismissible = meta.story({ args: { tone: "success", onDismiss: () => {} } });
