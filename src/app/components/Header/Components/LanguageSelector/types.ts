import type { Locale } from "@/services/i18n/types";

export interface LanguageOption {
  locale: Locale;
  label: string;
  languageTag: string;
  labelKey: "common.portuguese" | "common.english";
}
