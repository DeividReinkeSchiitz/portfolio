"use client";

import { useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTranslation } from "@/services/i18n";
import { getLocalizedPath, normalizeLocale } from "@/services/i18n/utils";
import type { Locale } from "@/services/i18n/types";
import { LANGUAGE_OPTIONS } from "./constants";
import { persistLocalePreference } from "./utils";

const LanguageSelector = () => {
  // Translation
  const { t, i18n } = useTranslation();

  // Navigation
  const pathname = usePathname();
  const router = useRouter();

  // State Hooks
  const [isPending, startTransition] = useTransition();

  // Derived/Memoized
  const currentLocale = normalizeLocale(i18n.resolvedLanguage) ?? "pt";

  // Callbacks
  const handleLocaleChange = (locale: Locale) => {
    if (locale === currentLocale || isPending) return;

    const { hash, search } = window.location;
    const destination = getLocalizedPath(`${pathname}${search}${hash}`, locale);
    persistLocalePreference(locale);
    // A cached App Router navigation can append a fragment that is already present.
    if (hash) {
      window.location.assign(destination);
      return;
    }
    startTransition(() => router.push(destination, { scroll: false }));
  };

  // Render
  return (
    <fieldset disabled={isPending} className="flex shrink-0 items-center gap-1 rounded-xl border border-[var(--theme-muted)] p-1">
      <legend className="sr-only">{t("common.language")}</legend>
      {LANGUAGE_OPTIONS.map((option) => (
        <button
          key={option.locale}
          type="button"
          lang={option.languageTag}
          aria-label={t(option.labelKey)}
          aria-pressed={currentLocale === option.locale}
          onClick={() => handleLocaleChange(option.locale)}
          className="portfolio-option min-h-8 rounded-lg px-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-offset-2 disabled:cursor-wait"
        >
          {option.label}
        </button>
      ))}
    </fieldset>
  );
};

export default LanguageSelector;
