export const THEME_STORAGE_KEY = "portfolio-theme";
export const DARK_THEME_QUERY = "(prefers-color-scheme: dark)";

export const THEME_INIT_SCRIPT = `
  try {
    const theme = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    }
  } catch {}
`;
