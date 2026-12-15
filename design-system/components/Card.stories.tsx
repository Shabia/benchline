import preview from "../../.storybook/preview";
import { Button } from "./Button";
import { Card } from "./Card";

const meta = preview.meta({
  title: "Components/Card",
  component: Card,
  args: {
    title: "Current run",
    description: "Run R-1042 on Sequencer Bay 2",
    children: <p className="text-sm text-fg-secondary">48 of 96 samples sequenced. About 3 hours remaining.</p>,
  },
});

export const Default = meta.story({});
export const WithAction = meta.story({
  args: { actions: <Button variant="ghost" size="sm">View run</Button> },
});
export const BodyOnly = meta.story({ args: { title: undefined, description: undefined } });
