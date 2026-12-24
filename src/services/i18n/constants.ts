import type { Locale, LocalizedPage } from "./types";

export const SUPPORTED_LOCALES: readonly Locale[] = ["pt", "en"];
export const DEFAULT_LOCALE: Locale = "pt";
export const LOCALE_COOKIE_NAME = "portfolio-locale";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
export const DEFAULT_SITE_URL = "https://schiitz.com";
export const DEFAULT_NAMESPACE = "translation";
export const LOCALIZED_PAGES: readonly LocalizedPage[] = [
  "Home",
  "Projects",
  "Projects/capela",
  "Projects/ielb-plus",
  "Projects/int6",
  "Timeline",
  "Contact",
];
export const HTML_LANGUAGES: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
};
