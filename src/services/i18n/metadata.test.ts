import assert from "node:assert/strict";
import { describe, it } from "node:test";
import sitemap from "@/app/sitemap";
import { getStudyCatalog } from "@/app/[locale]/Projects/studies";
import robots from "@/app/robots";
import { LOCALIZED_PAGES, SUPPORTED_LOCALES } from "./constants";
import { getPageMetadata } from "./metadata/utils";
import { getSiteUrl } from "./utils";

describe("localized metadata", () => {
  it("provides a canonical and language alternatives for every localized page", () => {
    const siteUrl = getSiteUrl();

    for (const locale of SUPPORTED_LOCALES) {
      for (const page of LOCALIZED_PAGES) {
        const metadata = getPageMetadata(locale, page);
        assert.equal(metadata.alternates?.canonical, `${siteUrl}/${locale}/${page}`);
        assert.deepEqual(metadata.alternates?.languages, {
          "pt-BR": `${siteUrl}/pt/${page}`,
          en: `${siteUrl}/en/${page}`,
          "x-default": `${siteUrl}/pt/${page}`,
        });
        assert.equal(typeof metadata.title, "string");
        assert.ok(metadata.description);
      }
    }
  });

  it("uses localized titles and descriptions", () => {
    assert.equal(getPageMetadata("pt", "Projects").title, "Projetos | Deivid Reinke Schiitz");
    assert.equal(getPageMetadata("en", "Projects").title, "Projects | Deivid Reinke Schiitz");
    assert.notEqual(
      getPageMetadata("pt", "Contact").description,
      getPageMetadata("en", "Contact").description,
    );
  });

  it("lists each canonical page once and points robots to the same site", () => {
    const siteUrl = getSiteUrl();
    const entries = sitemap();

    const expectedCount = SUPPORTED_LOCALES.reduce((count, locale) => {
      const topics = Object.values(getStudyCatalog(locale)).flatMap((project) => project.topics);
      return count + LOCALIZED_PAGES.length + topics.length;
    }, 0);
    assert.equal(entries.length, expectedCount);
    assert.equal(new Set(entries.map(({ url }) => url)).size, expectedCount);
    assert.ok(entries.every(({ url }) => url.startsWith(`${siteUrl}/`)));
    assert.ok(entries.every(({ url }) => !/Websites|Mobiles|Others/.test(url)));
    assert.equal(robots().sitemap, `${siteUrl}/sitemap.xml`);
  });

  it("uses the configured site origin for all generated URLs", () => {
    const previousUrl = process.env.NEXT_PUBLIC_SITE_URL;
    process.env.NEXT_PUBLIC_SITE_URL = "https://portfolio.example/";

    try {
      assert.equal(getSiteUrl(), "https://portfolio.example");
      assert.equal(
        getPageMetadata("en", "Home").alternates?.canonical,
        "https://portfolio.example/en/Home",
      );
      assert.equal(robots().sitemap, "https://portfolio.example/sitemap.xml");
    } finally {
      if (previousUrl === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
      else process.env.NEXT_PUBLIC_SITE_URL = previousUrl;
    }
  });
});
