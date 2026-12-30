import preview from "../../../.storybook/preview";
import { CategoryIcon, type CategoryIconName } from "./CategoryIcon";

const names: Record<CategoryIconName, string> = {
  metabolic: "Metabolic",
  lipids: "Lipids",
  inflammation: "Inflammation",
  blood_count: "Blood count",
  liver: "Liver",
  kidney: "Kidney",
  cardiovascular: "Cardiovascular",
  vitamins_minerals: "Vitamins and minerals",
  hormones: "Hormones",
};

const meta = preview.meta({ title: "Components/CategoryIcon", component: CategoryIcon, args: { category: "lipids" } });

export const Default = meta.story({});
export const Small = meta.story({ args: { size: "sm" } });
export const AllCategories = meta.story({
  render: () => (
    <ul className="grid grid-cols-3 gap-4">
      {(Object.keys(names) as CategoryIconName[]).map((c) => (
        <li key={c} className="flex items-center gap-3 text-sm text-fg-primary">
          <CategoryIcon category={c} />
          {names[c]}
        </li>
      ))}
    </ul>
  ),
});
