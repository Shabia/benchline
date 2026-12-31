export type Theme = "light" | "dark";

const KEY = "optimal-theme";
const isTheme = (value: unknown): value is Theme => value === "light" || value === "dark";

/** Runs before the page is painted, so a chosen theme never flashes. With no choice, the CSS follows the device. */
export const themeScript = `try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

/** The theme on screen now: the person's choice, or the device setting. */
export function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (isTheme(chosen)) return chosen;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

const listeners = new Set<() => void>();

export function chooseTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Storage is blocked. The choice lasts until the page is reloaded.
  }
  listeners.forEach((listener) => listener());
}

/** Calls back when the theme changes here, on the device or in another tab. */
export function watchTheme(listener: () => void) {
  const device = window.matchMedia("(prefers-color-scheme: dark)");
  const otherTab = ({ key, newValue }: StorageEvent) => {
    if (key !== KEY) return;
    if (isTheme(newValue)) document.documentElement.dataset.theme = newValue;
    else delete document.documentElement.dataset.theme;
    listener();
  };
  listeners.add(listener);
  device.addEventListener("change", listener);
  window.addEventListener("storage", otherTab);
  return () => {
    listeners.delete(listener);
    device.removeEventListener("change", listener);
    window.removeEventListener("storage", otherTab);
  };
}
