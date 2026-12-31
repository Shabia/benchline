"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";

export interface SwitchProps extends Omit<SwitchPrimitive.Root.Props, "className" | "children"> {
  /** Always visible, beside the switch. Names what is on, such as "Dark theme". */
  label: string;
}

/** Turns one setting on or off straight away. The knob moves as well as changing colour. */
export function Switch({ label, ...props }: SwitchProps) {
  return (
    <label className="flex min-h-10 w-fit cursor-pointer items-center gap-2 text-sm font-medium has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50">
      {label}
      <SwitchPrimitive.Root
        data-slot="switch"
        className="flex h-6 w-10 shrink-0 items-center rounded-full border border-brand-default bg-surface-raised px-0.5 transition-colors data-checked:bg-brand-default"
        {...props}
      >
        <SwitchPrimitive.Thumb
          data-slot="switch-thumb"
          className="block size-4 rounded-full bg-brand-default transition-transform data-checked:translate-x-4.5 data-checked:bg-surface-raised"
        />
      </SwitchPrimitive.Root>
    </label>
  );
}
