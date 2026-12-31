import { definePreview } from "@storybook/nextjs-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import "../src/app/globals.css";
import { fontVariables } from "../src/app/fonts";

// The fonts are CSS variables on <html>, as in src/app/layout.tsx.
if (typeof document !== "undefined") document.documentElement.classList.add(...fontVariables.split(" "));

export default definePreview({
  globalTypes: {
    theme: { description: "Theme", toolbar: { title: "Theme", icon: "contrast", items: [{ value: "light", title: "Light" }, { value: "dark", title: "Dark" }], dynamicTitle: true } },
  },
  initialGlobals: { theme: "light" },
  decorators: [
    (Story, { globals }) => {
      document.documentElement.dataset.theme = globals.theme;
      return <Story />;
    },
  ],
  addons: [addonA11y(), addonDocs()],
  parameters: {
    layout: "padded",
    // Fail the a11y panel on violations so accessibility issues are visible during review.
    a11y: { test: "error" },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
});
