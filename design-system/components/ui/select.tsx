"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { CheckIcon, ChevronDownIcon } from "../icons";

export const Select = SelectPrimitive.Root;

export function SelectLabel(props: Omit<SelectPrimitive.Label.Props, "className">) {
  return <SelectPrimitive.Label data-slot="select-label" className="text-sm font-semibold" {...props} />;
}

export function SelectTrigger(props: Omit<SelectPrimitive.Trigger.Props, "className" | "children">) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className="flex h-10 min-w-40 items-center justify-between gap-2 rounded-full border border-brand-default bg-surface-raised px-4 text-sm whitespace-nowrap text-fg-primary transition-colors hover:bg-brand-light data-disabled:cursor-not-allowed data-disabled:opacity-50"
      {...props}
    >
      <SelectPrimitive.Value />
      <SelectPrimitive.Icon render={<ChevronDownIcon />} />
    </SelectPrimitive.Trigger>
  );
}

export function SelectContent({ children }: { children: React.ReactNode }) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner sideOffset={4} align="start" alignItemWithTrigger={false} className="z-50">
        <SelectPrimitive.Popup
          data-slot="select-content"
          className="max-h-(--available-height) min-w-(--anchor-width) overflow-y-auto rounded-lg border border-line-default bg-surface-raised p-1 text-fg-primary shadow-overlay transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0"
        >
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({ children, ...props }: Omit<SelectPrimitive.Item.Props, "className">) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className="flex min-h-10 cursor-default items-center justify-between gap-4 rounded-md px-3 text-sm select-none data-highlighted:bg-brand-light data-selected:font-semibold"
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator>
        <CheckIcon />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}
