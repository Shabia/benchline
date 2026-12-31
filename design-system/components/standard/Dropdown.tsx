"use client";

import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger } from "../ui/select";

export interface DropdownOption {
  /** Leave empty for the option that means no choice, such as "All states". */
  value: string;
  label: string;
}

export interface DropdownProps {
  /** Always visible, beside the field. */
  label: string;
  /** The name sent with the form. */
  name?: string;
  options: DropdownOption[];
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
}

/** Choose one option from a short list. Works with arrow keys, and by typing the first letters. */
export function Dropdown({ label, name, options, defaultValue, onValueChange, disabled }: DropdownProps) {
  return (
    <Select
      items={options}
      name={name}
      defaultValue={defaultValue ?? options[0]?.value}
      onValueChange={(value) => onValueChange?.(value ?? "")}
      disabled={disabled}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <SelectLabel>{label}</SelectLabel>
        <SelectTrigger />
      </div>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
