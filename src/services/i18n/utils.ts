import {
  DEFAULT_LOCALE,
  DEFAULT_SITE_URL,
  SUPPORTED_LOCALES,
} from "./constants";
import type { Locale } from "./types";

export const isLocale = (value: string | null | undefined): value is Locale =>
  SUPPORTED_LOCALES.some((locale) => locale === value);

export const normalizeLocale = (
  value: string | null | undefined,
): Locale | undefined => {
  const language = value?.trim().toLowerCase().split(/[-_]/)[0];

  if (isLocale(language)) return language;

  return undefined;
};

export const getPreferredLocale = (
  acceptLanguage: string | null | undefined,
  savedLocale?: string | null,
): Locale => {
  if (isLocale(savedLocale)) return savedLocale;

  const preferences = (acceptLanguage ?? "").split(",").map((entry) => {
    const [language, ...parameters] = entry.trim().split(";");
    const qualityParameter = parameters.find((parameter) =>
      parameter.trim().startsWith("q="),
    );
    const quality = qualityParameter
      ? Number(qualityParameter.trim().slice(2))
      : 1;

    return { locale: normalizeLocale(language), quality };
  });

  const supportedPreference = preferences
    .filter(
      ({ locale, quality }) =>
        locale && Number.isFinite(quality) && quality > 0 && quality <= 1,
    )
    .sort((first, second) => second.quality - first.quality)
    .find(({ locale }) => locale);

  return supportedPreference?.locale ?? DEFAULT_LOCALE;
};

export const getLocalizedPath = (pathname: string, locale: Locale): string => {
  const suffixIndex = pathname.search(/[?#]/);
  const path = suffixIndex < 0 ? pathname : pathname.slice(0, suffixIndex);
  const suffix = suffixIndex < 0 ? "" : pathname.slice(suffixIndex);
  const segments = path.split("/").filter(Boolean);

  if (isLocale(segments[0])) segments.shift();

  const pagePath = segments.length > 0 ? segments.join("/") : "Home";
  return `/${locale}/${pagePath}${suffix}`;
};

export const getSiteUrl = (): string =>
  new URL(process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).origin;
