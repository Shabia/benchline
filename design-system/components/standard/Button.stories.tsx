import preview from "../../../.storybook/preview";
import { Button } from "../ui/button";
import { ArrowUpIcon } from "../icons";

const meta = preview.meta({
  title: "Standard/Button",
  component: Button,
  args: { children: "Add results" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
});

export const Primary = meta.story({});
export const Secondary = meta.story({ args: { variant: "secondary", children: "Export data" } });
export const Ghost = meta.story({ args: { variant: "ghost", children: "See how this is calculated" } });
export const Danger = meta.story({ args: { variant: "danger", children: "Revoke access" } });
export const WithIcon = meta.story({ args: { icon: <ArrowUpIcon />, children: "Upload lab report" } });
export const Loading = meta.story({ args: { loading: true, children: "Saving results" } });
export const Disabled = meta.story({ args: { disabled: true, children: "Add results" } });
export const Small = meta.story({ args: { size: "sm", variant: "secondary", children: "Apply filters" } });
