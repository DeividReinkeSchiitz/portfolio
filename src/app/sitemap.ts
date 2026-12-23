import type { MetadataRoute } from "next";
import {
  LOCALIZED_PAGES,
  SUPPORTED_LOCALES,
} from "@/services/i18n/constants";
import { getLocalizedPath, getSiteUrl } from "@/services/i18n/utils";

const sitemap = (): MetadataRoute.Sitemap => {
  const siteUrl = getSiteUrl();

  return SUPPORTED_LOCALES.flatMap((locale) =>
    LOCALIZED_PAGES.map((page) => ({
      url: new URL(getLocalizedPath(page, locale), siteUrl).href,
      changeFrequency: page === "Contact" ? "yearly" : "monthly",
      priority: page === "Home" ? 1 : 0.8,
      alternates: {
        languages: {
          "pt-BR": new URL(getLocalizedPath(page, "pt"), siteUrl).href,
          en: new URL(getLocalizedPath(page, "en"), siteUrl).href,
        },
      },
    })),
  );
};

export default sitemap;
