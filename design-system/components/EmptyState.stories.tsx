import preview from "../../.storybook/preview";
import { Button } from "./Button";
import { EmptyState } from "./EmptyState";

const meta = preview.meta({
  title: "Components/EmptyState",
  component: EmptyState,
  args: {
    title: "No instruments match these filters",
    description: "Try another site or clear the status filter.",
  },
});

export const Default = meta.story({});
export const WithAction = meta.story({ args: { action: <Button variant="secondary">Clear filters</Button> } });
export const TitleOnly = meta.story({ args: { title: "No events in the last 24 hours", description: undefined } });
