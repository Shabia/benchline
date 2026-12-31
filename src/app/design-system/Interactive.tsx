"use client";

import { useState } from "react";
import { Button, Dialog, showToast, Toaster, type ToastMessage } from "@ds/components";

export function DialogExample() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Open example dialog
      </Button>
      <Dialog
        open={open}
        onClose={close}
        title="Share your results with Dr Priya Nair?"
        description="They will be able to view your biomarkers and biological age, read only, for 90 days. You can revoke access at any time."
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button onClick={close}>Share results</Button>
          </>
        }
      >
        <p>This is an example, so nothing is shared.</p>
      </Dialog>
    </>
  );
}

const messages: (ToastMessage & { action: string })[] = [
  { action: "Show information", tone: "info", title: "Biomarkers refreshed" },
  { action: "Show success", tone: "success", title: "12 results added", description: "Your biological age estimate has been updated." },
  {
    action: "Show error",
    tone: "error",
    title: "Results couldn't be saved",
    description: "An unexpected error stopped the import. Nothing was changed. Try again.",
  },
];

export function ToastExamples() {
  return (
    <>
      {messages.map(({ action, ...message }) => (
        <Button key={action} variant="secondary" onClick={() => showToast(message)}>
          {action}
        </Button>
      ))}
      <Toaster />
    </>
  );
}
