import type { Metadata } from "next";
import portuguese from "../locales/pt.json";
import english from "../locales/en.json";
import { getLocalizedPath, getSiteUrl } from "../utils";
import type { Locale, LocalizedPage } from "../types";

export const getPageMetadata = (
  locale: Locale,
  page: LocalizedPage,
  topic?: { slug: string; nav: string; description: string },
): Metadata => {
  const resources = locale === "pt" ? portuguese : english;
  const content = resources.metadata[page];
  const path = topic ? `${page}/${topic.slug}` : page;
  const canonical = new URL(getLocalizedPath(path, locale), getSiteUrl()).href;
  const portugueseUrl = new URL(getLocalizedPath(path, "pt"), getSiteUrl()).href;
  const englishUrl = new URL(getLocalizedPath(path, "en"), getSiteUrl()).href;
  const heading = topic ? `${topic.nav} · ${content.title.split(" · ")[0]}` : content.title;
  const title = `${heading} | ${resources.home.name}`;
  const description = topic?.description ?? content.description;
  const image = "coverTopic" in content ? {
    url: new URL(`/share/${path.split("/").slice(1).join("-")}-${locale}.jpg`, canonical).href,
    width: 1200,
    height: 630,
    alt: topic ? heading : `${content.title} · ${content.coverTopic}`,
  } : undefined;

  return {
    title,
    description,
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
      description,
      images: image && [image],
      url: canonical,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? "en_US" : "pt_BR",
      type: "website",
    },
    twitter: image && {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
};
