import preview from "../../../.storybook/preview";
import { Switch } from "../ui/switch";

const meta = preview.meta({ title: "Standard/Switch", component: Switch, args: { label: "Dark theme" } });

export const Off = meta.story({});
export const On = meta.story({ args: { defaultChecked: true } });
export const Disabled = meta.story({ args: { disabled: true } });
