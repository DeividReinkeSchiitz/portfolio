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
  const title = `${content.title} | ${resources.home.name}`;
  const image = "coverTopic" in content ? {
    url: new URL(`/share/${page.split("/")[1]}-${locale}.jpg`, canonical).href,
    width: 1200,
    height: 630,
    alt: `${content.title} · ${content.coverTopic}`,
  } : undefined;

  return {
    title,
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
      title,
      description: content.description,
      images: image && [image],
      url: canonical,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? "en_US" : "pt_BR",
      type: "website",
    },
    twitter: image && {
      card: "summary_large_image",
      title,
      description: content.description,
      images: [image],
    },
  };
};
