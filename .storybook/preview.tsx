import { definePreview } from "@storybook/nextjs-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import "../src/app/globals.css";

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    layout: "padded",
    // Fail the a11y panel on violations so accessibility issues are visible during review.
    a11y: { test: "error" },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
});
