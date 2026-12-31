import preview from "../../../.storybook/preview";
import { useState } from "react";
import { Button } from "../ui/button";
import { Dialog, type DialogProps } from "./Dialog";
import { TextBox } from "./TextBox";

function DialogDemo(props: Omit<DialogProps, "open" | "onClose"> & { trigger: string }) {
  const [open, setOpen] = useState(false);
  const { trigger, ...rest } = props;
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        {trigger}
      </Button>
      <Dialog {...rest} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

const meta = preview.meta({
  title: "Standard/Dialog",
  component: Dialog,
  args: { open: false, onClose: () => {}, title: "Share your results?" },
});

export const Confirmation = meta.story({
  render: () => (
    <DialogDemo
      trigger="Open confirmation"
      title="Share your results with Dr Priya Nair?"
      description="They will be able to view your biomarkers and biological age, read only, for 90 days. You can revoke access at any time."
      footer={
        <>
          <Button variant="secondary">Cancel</Button>
          <Button>Share results</Button>
        </>
      }
    />
  ),
});

export const EditWithReason = meta.story({
  render: () => (
    <DialogDemo
      trigger="Open edit with reason"
      title="Edit this result?"
      description="The original value is kept. This change is recorded with the time and your reason."
      footer={
        <>
          <Button variant="secondary">Cancel</Button>
          <Button>Save edit</Button>
        </>
      }
    >
      <TextBox label="Reason for edit" rows={3} required />
    </DialogDemo>
  ),
});
