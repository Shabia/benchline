import preview from "../../../.storybook/preview";
import { Dropdown } from "./Dropdown";
import { TextBox } from "./TextBox";

function Fields() {
  return (
    <div className="flex max-w-md flex-col gap-6">
      <Dropdown label="State" options={[{ value: "", label: "All states" }, { value: "above_range", label: "Above range" }]} />
      <TextBox label="Reason for edit" hint="Saved with the original value." required />
      <TextBox label="Reason for edit" error="Add a reason, so the change can be explained later." required />
    </div>
  );
}

const meta = preview.meta({ title: "Standard/Fields", component: Fields });

export const All = meta.story({});
