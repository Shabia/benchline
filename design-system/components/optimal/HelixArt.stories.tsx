import preview from "../../../.storybook/preview";
import { HelixArt } from "./HelixArt";

const meta = preview.meta({
  title: "Components/HelixArt",
  component: HelixArt,
  args: { variant: "band" },
  decorators: [
    (Story, { args }) => (
      <div className={args.variant === "band" ? "relative h-64 overflow-hidden rounded-xl" : "relative h-190 overflow-hidden"}>
        <Story />
      </div>
    ),
  ],
});

export const Band = meta.story({});
export const Backdrop = meta.story({ args: { variant: "backdrop" } });
