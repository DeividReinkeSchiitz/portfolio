import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getLocalizedPath,
  getPreferredLocale,
  normalizeLocale,
} from "./utils";

describe("locale negotiation", () => {
  it("normalizes the two supported regional languages", () => {
    assert.equal(normalizeLocale(" pt-BR "), "pt");
    assert.equal(normalizeLocale("EN_us"), "en");
    assert.equal(normalizeLocale("es-ES"), undefined);
    assert.equal(normalizeLocale(null), undefined);
  });

  it("prefers a saved language over the browser preference", () => {
    assert.equal(getPreferredLocale("en-US,en;q=0.9", "pt"), "pt");
    assert.equal(getPreferredLocale("pt-BR", "en"), "en");
  });

  it("ignores invalid saved preferences", () => {
    assert.equal(getPreferredLocale("en-GB", "fr"), "en");
    assert.equal(getPreferredLocale("pt-BR", ""), "pt");
    assert.equal(getPreferredLocale("pt-BR", "en-US"), "pt");
  });

  it("chooses the first supported browser language by quality", () => {
    assert.equal(getPreferredLocale("fr;q=1,pt;q=0.3,en-US;q=0.8"), "en");
    assert.equal(getPreferredLocale("en;q=0.4,pt-BR;q=0.9"), "pt");
  });

  it("preserves browser order when languages have the same quality", () => {
    assert.equal(getPreferredLocale("en;q=0.8,pt;q=0.8"), "en");
    assert.equal(getPreferredLocale("pt;q=0.8,en;q=0.8"), "pt");
  });

  it("ignores disallowed and malformed quality values", () => {
    assert.equal(getPreferredLocale("en;q=0,pt;q=0.7"), "pt");
    assert.equal(getPreferredLocale("en;q=invalid,pt;q=0.7"), "pt");
    assert.equal(getPreferredLocale("en;q=1.5,pt;q=0.7"), "pt");
    assert.equal(getPreferredLocale("en;q=-1,pt;q=0.7"), "pt");
  });

  it("falls back to Portuguese for unsupported or absent preferences", () => {
    assert.equal(getPreferredLocale("fr-FR,de;q=0.8"), "pt");
    assert.equal(getPreferredLocale("*"), "pt");
    assert.equal(getPreferredLocale(undefined), "pt");
  });
});

describe("localized internal paths", () => {
  it("opens Home for an unprefixed or locale-only root", () => {
    assert.equal(getLocalizedPath("/", "pt"), "/pt/Home");
    assert.equal(getLocalizedPath("/en", "en"), "/en/Home");
    assert.equal(getLocalizedPath("/pt/", "en"), "/en/Home");
  });

  it("adds or replaces the locale without changing the current page", () => {
    assert.equal(getLocalizedPath("/Projects", "en"), "/en/Projects");
    assert.equal(getLocalizedPath("/pt/Timeline", "en"), "/en/Timeline");
    assert.equal(getLocalizedPath("/en/Contact", "pt"), "/pt/Contact");
  });

  it("preserves query parameters and fragments during language switching", () => {
    assert.equal(
      getLocalizedPath("/pt/Projects?view=all&sort=name#learning", "en"),
      "/en/Projects?view=all&sort=name#learning",
    );
    assert.equal(getLocalizedPath("/Home#intro", "pt"), "/pt/Home#intro");
  });

  it("keeps unknown routes for the router to report as missing", () => {
    assert.equal(getLocalizedPath("/Missing", "en"), "/en/Missing");
  });
});
