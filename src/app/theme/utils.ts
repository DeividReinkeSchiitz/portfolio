import { DARK_THEME_QUERY, THEME_STORAGE_KEY } from "./constants";
import type { ThemePreference } from "./types";

let selectedTheme: ThemePreference | undefined;

const getThemeOverride = (): ThemePreference | undefined => {
  if (selectedTheme) return selectedTheme;
  const theme = document.documentElement.dataset.theme;
  if (theme === "light" || theme === "dark") {
    selectedTheme = theme;
  }
  return selectedTheme;
};

export const getActiveTheme = (): ThemePreference =>
  getThemeOverride() ?? (window.matchMedia(DARK_THEME_QUERY).matches ? "dark" : "light");

export const getServerActiveTheme = (): ThemePreference | null => null;

const applyThemeOverride = (theme: ThemePreference | undefined) => {
  const { dataset } = document.documentElement;
  if (dataset.theme === theme) return;
  if (theme) dataset.theme = theme;
  else delete dataset.theme;
};

export const subscribeToActiveTheme = (onChange: () => void) => {
  const syncTheme = () => {
    // Locale navigation can replace the attributes on the root element.
    applyThemeOverride(getThemeOverride());
    onChange();
  };
  const observer = new MutationObserver(syncTheme);
  const systemTheme = window.matchMedia(DARK_THEME_QUERY);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  systemTheme.addEventListener("change", onChange);
  syncTheme();
  return () => {
    observer.disconnect();
    systemTheme.removeEventListener("change", onChange);
  };
};

export const setThemePreference = (theme: ThemePreference) => {
  selectedTheme = theme;
  applyThemeOverride(theme);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // The current document can still switch themes when storage is unavailable.
  }
};
