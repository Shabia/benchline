"use client";

import { useRef, useState } from "react";
import { Button, Dialog, Toast } from "@ds/components";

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

export function ToastExamples() {
  const [dismissed, setDismissed] = useState(false);
  const showAgain = useRef<HTMLDivElement>(null);
  // The dismiss button goes away with its message, so focus moves to the button that brings it back.
  const dismiss = () => {
    setDismissed(true);
    showAgain.current?.querySelector("button")?.focus();
  };
  return (
    <>
      <Toast tone="info" title="Biomarkers refreshed" />
      {!dismissed && (
        <Toast tone="success" title="12 results added" description="Your biological age estimate has been updated." onDismiss={dismiss} />
      )}
      <Toast
        tone="error"
        title="Results couldn't be saved"
        description="An unexpected error stopped the import. Nothing was changed. Try again."
      />
      <div ref={showAgain}>
        <Button variant="secondary" onClick={() => setDismissed(false)}>
          Show dismissed message
        </Button>
      </div>
    </>
  );
}
