import preview from "../../../.storybook/preview";
import { Button } from "../ui/button";
import { showToast, Toaster, type ToastMessage } from "./Toast";

function ToastDemo(message: ToastMessage) {
  return (
    <>
      <Button variant="secondary" onClick={() => showToast(message)}>
        Show message
      </Button>
      <Toaster />
    </>
  );
}

const meta = preview.meta({
  title: "Standard/Toast",
  component: ToastDemo,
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
