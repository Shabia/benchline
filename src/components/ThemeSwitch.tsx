"use client";

import { useSyncExternalStore } from "react";
import { Switch } from "@ds/components";
import { chooseTheme, currentTheme, watchTheme } from "@/lib/theme";

/** Light or dark, in the header of every page. Follows the device until the person chooses. */
export function ThemeSwitch() {
  const theme = useSyncExternalStore(watchTheme, currentTheme, () => "light");
  return <Switch label="Dark theme" checked={theme === "dark"} onCheckedChange={(on) => chooseTheme(on ? "dark" : "light")} />;
}
