import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createTranslationInstance } from "@/app/providers/I18nProvider/utils";
import { TRANSLATION_RESOURCES } from "./config";
import type { TranslationTree } from "./types";

const getResourcePaths = (resource: TranslationTree, prefix = ""): string[] => {
  if (typeof resource === "string") return [prefix];

  return Object.entries(resource).flatMap(([key, value]) =>
    getResourcePaths(value, prefix ? `${prefix}.${key}` : key),
  );
};

describe("translation resources", () => {
  it("keeps Portuguese and English resource keys and array lengths aligned", () => {
    assert.deepEqual(
      getResourcePaths(TRANSLATION_RESOURCES.pt.translation).sort(),
      getResourcePaths(TRANSLATION_RESOURCES.en.translation).sort(),
    );
  });

  it("initializes independent instances synchronously in their requested language", () => {
    const portuguese = createTranslationInstance("pt");
    const english = createTranslationInstance("en");

    assert.notEqual(portuguese, english);
    assert.equal(portuguese.isInitialized, true);
    assert.equal(english.isInitialized, true);
    assert.equal(portuguese.t("common.navigation.projects"), "Projetos");
    assert.equal(english.t("common.navigation.projects"), "Projects");
    assert.equal(portuguese.t("common.navigation.projects"), "Projetos");
  });

  it("keeps changes in one locale instance isolated from another", async () => {
    const first = createTranslationInstance("en");
    const second = createTranslationInstance("en");
    await first.changeLanguage("pt");

    assert.equal(first.t("common.navigation.home"), "Início");
    assert.equal(second.t("common.navigation.home"), "Home");
  });

  it("uses Portuguese when an instance requests an unsupported language", async () => {
    const instance = createTranslationInstance("en");
    await instance.changeLanguage("fr");
    assert.equal(instance.t("common.navigation.projects"), "Projetos");
  });
});
