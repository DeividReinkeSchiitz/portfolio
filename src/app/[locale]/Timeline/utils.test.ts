import "../../../../tests/setup";
import assert from "node:assert/strict";
import { test } from "node:test";
import type { Locale } from "@/services/i18n/types";
import type { TimelineEventCopy } from "./types";
import en from "./locales/en.json";
import pt from "./locales/pt.json";
import { AZON_EVENT_ID, BRBYTE_EVENT_ID, UFMS_EVENT_ID, timelineData } from "./constants";
import {
  getLocalizedTimelineEvents,
  getTimelineTechnologyLabel,
} from "./utils";

type ResourceValue = string | ResourceValue[] | { [key: string]: ResourceValue };

const getResourcePaths = (value: ResourceValue, prefix = ""): string[] => {
  if (typeof value === "string") return [prefix];

  if (Array.isArray(value)) {
    return value.flatMap((item, index) =>
      getResourcePaths(item, `${prefix}.${index}`),
    );
  }

  return Object.keys(value).flatMap((key) =>
    getResourcePaths(value[key], `${prefix}.${key}`),
  );
};

const getNumericFacts = (copy: TimelineEventCopy): string[] =>
  JSON.stringify(copy).replace(/E2E|i18n/g, "").match(/\d+(?:[./]\d+)*%?/g)?.sort() ?? [];

test("Timeline resources have matching UI, event, and detail keys", () => {
  assert.deepEqual(getResourcePaths(pt).sort(), getResourcePaths(en).sort());
});

test("both languages cover every active event and no commented-out events", () => {
  const eventIds = timelineData.map((event) => String(event.id)).sort();

  assert.equal(eventIds.length, 8);
  assert.deepEqual(Object.keys(pt.events).sort(), eventIds);
  assert.deepEqual(Object.keys(en.events).sort(), eventIds);
});

test("UFMS groups the degree, publications and thesis without duplicate events", () => {
  const degrees = timelineData.filter(({ company }) => company === "Federal University of Mato Grosso do Sul");
  assert.deepEqual(degrees.map(({ id, section }) => [id, section]), [[UFMS_EVENT_ID, "education"]]);
  const facts = (copy: typeof pt.ufms) => JSON.stringify(copy).match(/\d+(?:[.,]\d+)?/g)?.map((n) => n.replace(",", ".")).sort();
  assert.deepEqual(facts(pt.ufms), facts(en.ufms));
});

const locales: Locale[] = ["pt", "en"];

for (const locale of locales) {
  test(`${locale} describes the entire Controllr backend as C in the BrByte role details`, () => {
    const event = getLocalizedTimelineEvents(locale).find(({ id }) => id === BRBYTE_EVENT_ID);
    assert.ok(event?.details?.responsibilities);
    assert.equal(event.company, "BrByte");
    assert.match(event.description, /Controllr/);
    assert.match(event.description, locale === "pt" ? /backend inteiramente escrito em C/ : /backend written entirely in C/);
    assert.ok(event.details.responsibilities.some((item) => /REST.*\bC\b.*PostgreSQL/.test(item)));
    assert.ok(event.technologies?.includes("C"));
    assert.doesNotMatch(JSON.stringify(event), /node\.?js/i);
  });

  test(`${locale} separates Azon's WordPress sites from its React and Node.js applications in role details`, () => {
    const event = getLocalizedTimelineEvents(locale).find(({ id }) => id === AZON_EVENT_ID);
    assert.ok(event?.details?.responsibilities);
    assert.equal(event.company, "Azon");
    const websites = locale === "pt" ? /sites institucionais.*WordPress/ : /business websites.*WordPress/;
    const applications = locale === "pt"
      ? /aplicações mais complexas.*React.*Node\.js/
      : /more complex applications.*React.*Node\.js/;
    for (const pattern of [websites, applications]) {
      assert.match(event.description, pattern);
      assert.ok(event.details.responsibilities.some((item) => pattern.test(item)));
    }
  });

  test(`${locale} preserves event order, metadata, technologies, and public links`, () => {
    const baseline = JSON.stringify(timelineData);
    const localizedEvents = getLocalizedTimelineEvents(locale);

    assert.deepEqual(
      localizedEvents.map((event) => event.id),
      timelineData.map((event) => event.id),
    );

    for (const [index, event] of localizedEvents.entries()) {
      const source = timelineData[index];
      assert.equal(event.type, source.type);
      assert.equal(event.image, source.image);
      assert.deepEqual(event.technologies, source.technologies);
      assert.deepEqual(
        event.details?.links?.map(({ url, linkType }) => ({ url, linkType })),
        source.details?.links?.map(({ url, linkType }) => ({ url, linkType })),
      );
    }

    assert.equal(JSON.stringify(timelineData), baseline);
  });

  test(`${locale} retains every active description, detail item, and link label`, () => {
    const copies: Record<string, TimelineEventCopy> = { pt, en }[locale].events;

    for (const event of timelineData) {
      const copy = copies[event.id];
      assert.ok(copy.year.trim());
      assert.ok(copy.title.trim());
      assert.ok(copy.company.trim());
      assert.ok(copy.description.trim());
      assert.equal(Boolean(copy.location), Boolean(event.location));
      assert.equal(
        Boolean(copy.details?.fullDescription),
        Boolean(event.details?.fullDescription),
      );
      assert.equal(
        copy.details?.responsibilities?.length,
        event.details?.responsibilities?.length,
      );
      assert.equal(
        copy.details?.achievements?.length,
        event.details?.achievements?.length,
      );
      assert.equal(copy.details?.linkLabels?.length, event.details?.links?.length);
    }
  });
}

test("translated events preserve all dates, metrics, ranks, and publication numbers", () => {
  const englishCopies: Record<string, TimelineEventCopy> = en.events;
  const portugueseCopies: Record<string, TimelineEventCopy> = pt.events;

  for (const event of timelineData) {
    assert.deepEqual(
      getNumericFacts(portugueseCopies[event.id]),
      getNumericFacts(englishCopies[event.id]),
      `Numeric facts differ for event ${event.id}`,
    );
  }
});

test("INT6 identifies the confirmed technician provisioning app in both languages", () => {
  assert.match(en.events["0"].description, /INT6’s technician provisioning app/);
  assert.match(pt.events["0"].description, /aplicativo de provisionamento para técnicos da INT6/);
});

test("English copy preserves the authoritative history with the approved INT6 clarification", () => {
  const copies: Record<string, TimelineEventCopy> = en.events;
  const removeClarification = (text: string) =>
    text.replaceAll("INT6’s technician provisioning app", "INT6");

  for (const event of timelineData) {
    const copy = copies[event.id];
    assert.equal(copy.year, event.year);
    assert.equal(copy.title, event.title);
    assert.equal(copy.company, event.company);
    assert.equal(copy.location, event.location);
    assert.equal(removeClarification(copy.description), event.description);
    assert.equal(
      removeClarification(copy.details?.fullDescription ?? ""),
      event.details?.fullDescription ?? "",
    );
    assert.deepEqual(copy.details?.responsibilities, event.details?.responsibilities);
    assert.deepEqual(
      copy.details?.achievements?.map(removeClarification),
      event.details?.achievements,
    );
    assert.deepEqual(copy.details?.linkLabels, event.details?.links?.map((link) => link.label));
  }
});

test("technology labels translate concepts while preserving canonical brands", () => {
  assert.equal(getTimelineTechnologyLabel("Design Patterns", "pt"), "Padrões de Projeto");
  assert.equal(getTimelineTechnologyLabel("Data Structures", "pt"), "Estruturas de Dados");
  assert.equal(getTimelineTechnologyLabel("Design Patterns", "en"), "Design Patterns");
  assert.equal(getTimelineTechnologyLabel("React Native", "pt"), "React Native");
  assert.equal(getTimelineTechnologyLabel("React Native", "en"), "React Native");
});
