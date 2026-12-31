import assert from "node:assert/strict";
import { test } from "node:test";
import { getStudyCatalog } from "../../studies";
import { getLegacyDestination } from "./links";

test("old project fragments resolve within their project and keep demo anchors and referral parameters", () => {
  for (const locale of ["pt", "en"] as const) {
    const catalog = getStudyCatalog(locale);
    for (const [id, { topics }] of Object.entries(catalog)) {
      const index = `/${locale}/Projects/${id}`;
      const resolve = (hash: string) => getLegacyDestination({ index, topics }, { hash, search: "?ref=portfolio" });
      assert.equal(resolve(""), undefined);
      assert.equal(resolve("#unknown"), undefined);
      assert.equal(resolve("#" + id), undefined);
      for (const { slug } of topics) {
        assert.equal(resolve("#" + slug), `${index}/${slug}?ref=portfolio`);
      }
    }
    const cases = [
      ["capela", "arquitetura", "scheduled-update"],
      ["capela", "performance", "liturgia"],
      ["ielb-plus", "lotes", "retomada"],
      ["ielb-plus", "planos", "continuar"],
      ["int6", "concorrencia", "ordem-de-execucao"],
    ] as const;
    for (const [id, slug, anchor] of cases) {
      const index = `/${locale}/Projects/${id}`;
      assert.equal(
        getLegacyDestination({ index, topics: catalog[id].topics }, { hash: "#" + anchor, search: "?ref=portfolio" }),
        `${index}/${slug}?ref=portfolio#${anchor}`,
      );
    }
  }
});
