import preview from "../../../.storybook/preview";
import { Button } from "../ui/button";
import { EmptyState } from "./EmptyState";

const meta = preview.meta({
  title: "Standard/EmptyState",
  component: EmptyState,
  args: {
    title: "No biomarkers match these filters",
    description: "Try another category or clear the state filter.",
  },
});

export const Default = meta.story({});
export const WithAction = meta.story({ args: { action: <Button variant="secondary">Clear filters</Button> } });
export const TitleOnly = meta.story({ args: { title: "No results for this biomarker yet", description: undefined } });
