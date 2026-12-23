import type { Metadata } from "next";
import portuguese from "../locales/pt.json";
import english from "../locales/en.json";
import { getLocalizedPath, getSiteUrl } from "../utils";
import type { Locale, LocalizedPage } from "../types";

export const getPageMetadata = (
  locale: Locale,
  page: LocalizedPage,
): Metadata => {
  const resources = locale === "pt" ? portuguese : english;
  const content = resources.metadata[page];
  const canonical = new URL(getLocalizedPath(page, locale), getSiteUrl()).href;
  const portugueseUrl = new URL(getLocalizedPath(page, "pt"), getSiteUrl()).href;
  const englishUrl = new URL(getLocalizedPath(page, "en"), getSiteUrl()).href;

  return {
    title: `${content.title} | Deivid Reinke Schiitz`,
    description: content.description,
    alternates: {
      canonical,
      languages: {
        "pt-BR": portugueseUrl,
        en: englishUrl,
        "x-default": portugueseUrl,
      },
    },
    openGraph: {
      title: `${content.title} | Deivid Reinke Schiitz`,
      description: content.description,
      url: canonical,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? "en_US" : "pt_BR",
      type: "website",
    },
  };
};
