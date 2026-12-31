import preview from "../../../.storybook/preview";
import { Button } from "../ui/button";
import { Card } from "./Card";

const meta = preview.meta({
  title: "Standard/Card",
  component: Card,
  args: {
    title: "Biological age estimate",
    description: "Calculated 3 Dec 2026 from 9 blood markers",
    children: <p className="text-sm text-fg-primary">48.6 (range 46 to 51). For interest, not a diagnosis.</p>,
  },
});

export const Default = meta.story({});
export const WithAction = meta.story({
  args: { actions: <Button variant="ghost" size="sm">See what drove it</Button> },
});
export const BodyOnly = meta.story({ args: { title: undefined, description: undefined } });
