"use client";

import { useSyncExternalStore } from "react";
import {
  getActiveTheme,
  getServerActiveTheme,
  setThemePreference,
  subscribeToActiveTheme,
} from "@/app/theme/utils";
import { useTranslation } from "@/services/i18n";
import { THEME_OPTIONS } from "./constants";

const ThemeSelector = () => {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const activeTheme = useSyncExternalStore(
    subscribeToActiveTheme,
    getActiveTheme,
    getServerActiveTheme,
  );

  // Render
  return (
    <fieldset className="flex shrink-0 rounded-xl border border-[var(--theme-muted)] p-1">
      <legend className="sr-only">{t("common.theme.label")}</legend>
      {THEME_OPTIONS.map(({ value, Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={t(`common.theme.${value}`)}
          aria-pressed={activeTheme === value}
          title={t(`common.theme.${value}`)}
          onClick={() => setThemePreference(value)}
          className="portfolio-option flex h-8 w-8 items-center justify-center rounded-lg focus-visible:outline-offset-2 aria-[pressed=false]:hover:bg-[var(--theme-inset)] aria-[pressed=false]:hover:text-[var(--theme-card-ink)]"
        >
          <Icon aria-hidden="true" size={16} />
        </button>
      ))}
    </fieldset>
  );
};

export default ThemeSelector;
