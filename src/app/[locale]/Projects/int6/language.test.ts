import assert from "node:assert/strict";
import { test } from "node:test";
import { getExecution, getTranslations, languages } from "./language";

test("the two example requests start with normalized languages and running messages", () => {
  const rows = getTranslations("start", "en");
  assert.deepEqual(rows.map(({ request, stored, message }) => [request, stored, message]), [
    ["pt", "pt-BR", "Fluxo em andamento"],
    ["es-MX", "es", "Flujo en curso"],
  ]);
});

test("changing the request language leaves both saved languages and replies intact", () => {
  for (const language of languages) {
    const rows = getTranslations("concurrent", language);
    assert.deepEqual(rows.map(row => row.request), [language, language]);
    assert.deepEqual(rows.map(({ id, language, message }) => [id, language, message]), [
      ["A", "pt-BR", "Fluxo finalizado"],
      ["B", "es", "Flujo finalizado"],
    ]);
  }
});

test("legacy flows use original client preferences or fall back to English", () => {
  const [a, b] = getTranslations("legacy", "es");
  assert.equal(a.language, "pt-BR");
  assert.equal(b.request, "pt");
  assert.equal(b.stored, null);
  assert.equal(b.language, "en");
  assert.equal(b.message, "Flow finished");
});

test("only the hypothetical shared translator changes the waiting flow's response", () => {
  const changed = (isolated: boolean) => getExecution(isolated)
    .filter(row => row.response !== row.initial).map(row => row.id);
  assert.deepEqual(changed(false), ["B"]);
  assert.deepEqual(changed(true), []);
});
