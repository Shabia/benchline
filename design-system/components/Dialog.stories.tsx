import preview from "../../.storybook/preview";
import { useState } from "react";
import { Button } from "./Button";
import { Dialog, type DialogProps } from "./Dialog";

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
  title: "Components/Dialog",
  component: Dialog,
  args: { open: false, onClose: () => {}, title: "Start this run?" },
});

export const Confirmation = meta.story({
  render: () => (
    <DialogDemo
      trigger="Open confirmation"
      title="Start run R-1042?"
      description="96 samples on Sequencer Bay 2. The instrument will be unavailable for about 6 hours."
      footer={
        <>
          <Button variant="secondary">Cancel</Button>
          <Button>Start run</Button>
        </>
      }
    />
  ),
});

export const OverrideWithReason = meta.story({
  render: () => (
    <DialogDemo
      trigger="Open QC override"
      role="alertdialog"
      title="Override failed QC check?"
      description="This is recorded in the audit log with your name, the time and your reason."
      footer={
        <>
          <Button variant="secondary">Cancel</Button>
          <Button variant="danger">Override QC check</Button>
        </>
      }
    >
      <label htmlFor="reason" className="mb-1 block text-sm font-medium text-fg-primary">
        Reason for override (required)
      </label>
      <textarea
        id="reason"
        rows={3}
        className="w-full rounded-md border border-line-input bg-surface-raised p-2 text-sm text-fg-primary"
      />
    </DialogDemo>
  ),
});
