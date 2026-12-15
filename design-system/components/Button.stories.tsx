import preview from "../../.storybook/preview";
import { Button } from "./Button";
import { PlayIcon } from "./icons";

const meta = preview.meta({
  title: "Components/Button",
  component: Button,
  args: { children: "Start run" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
});

export const Primary = meta.story({});
export const Secondary = meta.story({ args: { variant: "secondary", children: "Save as draft" } });
export const Ghost = meta.story({ args: { variant: "ghost", children: "View audit log" } });
export const Danger = meta.story({ args: { variant: "danger", children: "Override QC check" } });
export const WithIcon = meta.story({ args: { icon: <PlayIcon />, children: "Start run" } });
export const Loading = meta.story({ args: { loading: true, children: "Starting run" } });
export const Disabled = meta.story({ args: { disabled: true, children: "Start run" } });
export const Small = meta.story({ args: { size: "sm", variant: "secondary", children: "Filter" } });
