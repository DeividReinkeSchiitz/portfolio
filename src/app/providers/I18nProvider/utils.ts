import { createInstance } from "i18next";
import { TRANSLATION_RESOURCES } from "@/services/i18n/config";
import {
  DEFAULT_LOCALE,
  DEFAULT_NAMESPACE,
  SUPPORTED_LOCALES,
} from "@/services/i18n/constants";
import type { Locale } from "@/services/i18n/types";

export const createTranslationInstance = (locale: Locale) => {
  const instance = createInstance();

  // Bundled resources initialize synchronously so SSR and hydration share one locale.
  void instance.init({
    lng: locale,
    fallbackLng: DEFAULT_LOCALE,
    supportedLngs: [...SUPPORTED_LOCALES],
    defaultNS: DEFAULT_NAMESPACE,
    resources: TRANSLATION_RESOURCES,
    initAsync: false,
    returnNull: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });

  return instance;
};
