import { LOCALE_COOKIE_MAX_AGE, LOCALE_COOKIE_NAME } from "@/services/i18n/constants";
import type { Locale } from "@/services/i18n/types";

/** Saves an explicit choice before navigation, including when the next page is cached. */
export const persistLocalePreference = (locale: Locale): void => {
  const secureAttribute = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${LOCALE_COOKIE_NAME}=${locale}; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax${secureAttribute}`;
};
