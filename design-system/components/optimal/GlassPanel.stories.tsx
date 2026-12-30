import preview from "../../../.storybook/preview";
import { GlassPanel } from "./GlassPanel";
import { HelixArt } from "./HelixArt";

const meta = preview.meta({
  title: "Components/GlassPanel",
  component: GlassPanel,
  args: { children: <p className="p-4 text-base text-fg-primary">18 biomarkers</p> },
  decorators: [
    (Story) => (
      <div className="relative overflow-hidden rounded-xl p-8">
        <HelixArt variant="band" />
        <div className="relative">
          <Story />
        </div>
      </div>
    ),
  ],
});

export const Window = meta.story({});
export const CardVariant = meta.story({ name: "Card", args: { variant: "card" } });
