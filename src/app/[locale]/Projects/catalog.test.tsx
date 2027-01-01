import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import postcss from "postcss";
import { renderToStaticMarkup } from "react-dom/server";
import I18nProvider from "@/app/providers/I18nProvider";
import ProjectCatalog from "./Components/ProjectCatalog";
import ProjectDetails from "./Components/ProjectDetails";
import { OTHER_PROJECT_IDS, PROJECT_SECTION_IDS } from "./constants";
import {
  LEARNING_MOBILE_PROJECTS,
  LEARNING_OTHER_PROJECTS,
  LEARNING_WEBSITE_PROJECTS,
} from "./learning/constants";
import english from "./locales/en.json";
import portuguese from "./locales/pt.json";
import type { ProjectCatalogSource, ProjectCopy, ProjectLocale, ProjectMetadata } from "./types";
import {
  getLocalizedProjects,
  getProjectMetadata,
  getProjectFromFragment,
  getPublicAssetPath,
  getProjectPlainText,
} from "./utils";

const ORIGINAL_PROFESSIONAL_LINKS = {
  capela: [
    { kind: "product", url: "https://bibliotecacatolica.com.br/lp-capela/" },
    { kind: "appStore", url: "https://apps.apple.com/br/app/capela/id6741879870" },
    { kind: "admin", url: "https://admin.capelaapp.com.br", isRestricted: true },
  ],
  "ielb-plus": [
    { kind: "appStore", url: "https://apps.apple.com/br/app/ielb/id6745822842" },
    { kind: "product", url: "https://fleye.com.br/our-stories/ielb" },
    { kind: "admin", url: "https://admin.ielb.org.br", isRestricted: true },
  ],
  int6: [
    { kind: "appStore", url: "https://apps.apple.com/br/app/int6-provisionamento/id6751339411" },
    { kind: "product", url: "https://int6tech.com.br/en/" },
  ],
};

const GROWTH_FIXTURES = [
  {
    metadata: {
      id: "field-notes-app", classification: "professional", images: [], technologies: [],
      links: [{ kind: "appStore", url: "https://example.com/field-notes/app" }],
    },
    pt: { name: "Caderno de Campo", description: "Registrei observações offline.", contribution: "Implementei a sincronização." },
    en: { name: "Field Notebook", description: "I recorded observations offline.", contribution: "I implemented synchronization." },
  },
  // These slugs exercise a namespace separate from the dialogue's accessible labels.
  {
    metadata: {
      id: "description", classification: "learning", images: [], technologies: [],
      links: [{ kind: "github", url: "https://example.com/map-workshop/code" }],
    },
    pt: { name: "Oficina de Mapas", description: "Explorei mapas interativos.", contribution: "Aprendi a usar coordenadas." },
    en: { name: "Map Workshop", description: "I explored interactive maps.", contribution: "I learned how to use coordinates." },
  },
  {
    metadata: {
      id: "title", classification: "professional", images: [], technologies: [],
      links: [{ kind: "product", url: "https://example.com/river-studio" }],
    },
    pt: { name: "Estúdio do Rio", description: "Criei um site para o estúdio.", contribution: "Implementei a página de reservas." },
    en: { name: "River Studio", description: "I built a website for the studio.", contribution: "I implemented the booking page." },
  },
] satisfies { metadata: ProjectMetadata; pt: GrowthFixtureCopy; en: GrowthFixtureCopy }[];

type GrowthFixtureCopy = { name: string; description: string; contribution: string };

const getGrowthCatalog = (): ProjectCatalogSource => {
  const readFixtureCopy = ({ name, description, contribution }: GrowthFixtureCopy): ProjectCopy => ({
    name, description, tagline: description, highlights: [contribution],
    role: "", context: "", fullDescription: "", features: [], challenges: [], learnings: [], stackDescriptions: [],
  });
  return {
    metadata: [...GROWTH_FIXTURES.map((entry) => entry.metadata), ...getProjectMetadata()],
    copy: {
      pt: { ...portuguese.entries, ...Object.fromEntries(GROWTH_FIXTURES.map((entry) => [entry.metadata.id, readFixtureCopy(entry.pt)])) },
      en: { ...english.entries, ...Object.fromEntries(GROWTH_FIXTURES.map((entry) => [entry.metadata.id, readFixtureCopy(entry.en)])) },
    },
  };
};

test("catalog preserves all original project classifications and professional order", () => {
  const catalog = getProjectMetadata();
  assert.equal(new Set(catalog.map((project) => project.id)).size, catalog.length);
  const professional = catalog.filter((project) => project.classification === "professional");
  assert.deepEqual(professional.filter((project) => Object.hasOwn(ORIGINAL_PROFESSIONAL_LINKS, project.id))
    .map((project) => project.id), ["capela", "ielb-plus", "int6"]);
  const learning = new Set(catalog.filter((project) => project.classification === "learning").map((project) => project.id));
  for (const id of [
    "admin-panel", "portfolio", "twitter-clone", "qacademic", "pill-dispenser", "covid-data-view",
    "structured-c-code", "comportc", "firebase-functions-template", "postgres-nodejs-template", "window-npm-package",
  ]) {
    assert.ok(learning.has(id), id);
  }
  assert.deepEqual(PROJECT_SECTION_IDS, ["professional", "learning"]);
});

test("learning adapters preserve every original image, technology, icon and public link", () => {
  const catalog = getProjectMetadata();
  for (const source of [...LEARNING_WEBSITE_PROJECTS, ...LEARNING_MOBILE_PROJECTS]) {
    const project = catalog.find((entry) => entry.id === source.id);
    assert.ok(project, source.id);
    const images = "image" in source ? [source.image] : source.images;
    assert.deepEqual(project.images, images.map(getPublicAssetPath));
    assert.deepEqual(project.technologies.map((entry) => entry.name), source.stacks.map((stack) => stack.name));
    assert.deepEqual(project.technologies.map((entry) => entry.icon), source.stacks.map((stack) => getPublicAssetPath(stack.icon)));
    assert.deepEqual(project.technologies.map((entry) => entry.color), source.stacks.map((stack) => stack.color));
    assert.equal(project.icon, getPublicAssetPath(source.icon));
    assert.equal(project.color, source.color);
    assert.equal(project.links.find((link) => link.kind === "github")?.url, source.github);
    assert.equal(project.links.find((link) => link.kind === "live")?.url, source.live);
  }
  for (const source of LEARNING_OTHER_PROJECTS) {
    const project = catalog.find((entry) => entry.id === OTHER_PROJECT_IDS[source.id]);
    assert.ok(project, source.name);
    assert.deepEqual(project.images, [getPublicAssetPath(source.image)]);
    assert.equal(project.icon, getPublicAssetPath(source.icon));
    assert.equal(project.color, source.color);
    assert.deepEqual(project.technologies.map((entry) => entry.name), source.stacks);
    assert.equal(project.links.find((link) => link.kind === "github")?.url, source.github);
    assert.equal(project.links.find((link) => link.kind === "live")?.url, source.live);
  }
});

test("learning dialogs link to the portfolio, SQL and Firebase sources in both languages", () => {
  for (const locale of ["pt", "en"] as const) {
    const projects = getLocalizedProjects(locale);
    for (const [id, repository] of [
      ["portfolio", "portfolio"],
      ["postgres-nodejs-template", "sqlnode"],
      ["firebase-functions-template", "FirebaseFunctionsTemplate"],
    ]) {
      const project = projects.find((entry) => entry.id === id);
      assert.ok(project);
      const dialog = renderToStaticMarkup(
        <I18nProvider locale={locale}><ProjectDetails project={project} onClose={() => undefined} /></I18nProvider>,
      );
      assert.ok(dialog.includes(`href="https://github.com/DeividReinkeSchiitz/${repository}"`), id);
      if (id === "portfolio") assert.doesNotMatch(dialog, /Three\.js|React Three Fiber/i);
    }
  }
});

test("English learning descriptions, highlights and details match the catalog sources", () => {
  const projects = getLocalizedProjects("en");
  for (const source of [...LEARNING_WEBSITE_PROJECTS, ...LEARNING_MOBILE_PROJECTS]) {
    const project = projects.find((entry) => entry.id === source.id);
    assert.ok(project, source.id);
    assert.equal(project.name, source.name);
    assert.equal(project.description, source.description);
    assert.equal(project.tagline, source.tagline);
    assert.equal(project.role, source.role);
    assert.deepEqual(project.highlights, source.highlights);
    assert.deepEqual(project.technologies.map((entry) => entry.description), source.stacks.map((stack) => stack.description));
  }
  for (const source of LEARNING_OTHER_PROJECTS) {
    const project = projects.find((entry) => entry.id === OTHER_PROJECT_IDS[source.id]);
    assert.ok(project, source.name);
    assert.equal(project.description, source.description);
    assert.equal(project.fullDescription, source.details?.fullDescription);
    assert.deepEqual(project.features, source.details?.features);
    assert.deepEqual(project.challenges, source.details?.challenges);
    assert.deepEqual(project.learnings, source.details?.learnings);
  }
});

test("both locale resources cover the same UI keys and complete project detail structures", () => {
  assert.deepEqual(Object.keys(portuguese), Object.keys(english));
  assert.deepEqual(Object.keys(portuguese.labels), Object.keys(english.labels));
  assert.deepEqual(Object.keys(portuguese.actions), Object.keys(english.actions));
  assert.deepEqual(Object.keys(portuguese.technologyLabels), Object.keys(english.technologyLabels));
  assert.deepEqual(Object.keys(portuguese.sections), Object.keys(english.sections));
  assert.deepEqual(Object.keys(portuguese.entries).sort(), Object.keys(english.entries).sort());
  const ids = getProjectMetadata().map((project) => project.id);
  const translatedEntries: Readonly<Record<string, ProjectCopy | undefined>> = portuguese.entries;
  const originalEntries: Readonly<Record<string, ProjectCopy | undefined>> = english.entries;
  for (const id of ids) {
    const original = originalEntries[id];
    const translated = translatedEntries[id];
    assert.ok(original && translated, id);
    assert.deepEqual(Object.keys(translated).sort(), Object.keys(original).sort(), id);
    for (const key of ["highlights", "features", "challenges", "learnings", "stackDescriptions"] satisfies (keyof ProjectCopy)[]) {
      assert.equal(translated[key].length, original[key].length, `${id}.${key}`);
    }
    assert.ok(translated.name.trim(), id);
    assert.ok(translated.description.trim(), id);
    assert.equal(Boolean(translated.tagline), Boolean(original.tagline), id);
    assert.equal(Boolean(translated.fullDescription), Boolean(original.fullDescription), id);
  }
  assert.equal(getLocalizedProjects("en").find((project) => project.id === "int6")?.name, portuguese.entries.int6.name);
  assert.equal(getLocalizedProjects("pt").find((project) => project.id === "int6")?.name, "INT6 · Provisionamento");
});

test("all reused local assets exist and proprietary products have public evidence without fake repositories", () => {
  for (const project of getProjectMetadata()) {
    assert.ok(project.icon, `Missing project icon: ${project.id}`);
    assert.match(project.color ?? "", /^#[0-9a-f]{6}$/i, `Missing or invalid project color: ${project.id}`);
    const assets = [...project.images, project.icon];
    if (project.cover) assets.push(project.cover);
    for (const technology of project.technologies) {
      if (technology.icon) assets.push(technology.icon);
    }
    for (const asset of assets) assert.ok(existsSync(join(process.cwd(), "public", asset)), asset);
    for (const link of project.links.filter((entry) => entry.kind === "admin")) assert.equal(link.isRestricted, true);
  }
  assert.equal(getProjectPlainText("A <span>project</span> description"), "A project description");
});

test("featured cases and mobile learning projects use local raster screenshots for covers and galleries", () => {
  const catalog = getProjectMetadata();
  const ids = ["capela", "ielb-plus", "int6", ...LEARNING_MOBILE_PROJECTS.map((project) => project.id)];
  for (const id of ids) {
    const project = catalog.find((item) => item.id === id);
    assert.ok(project, id);
    assert.ok(project.images.length > 0, id);
    const screenshots = new Set(project.images);
    if (project.cover) screenshots.add(project.cover);
    for (const image of screenshots) {
      assert.match(image, /^\/(?:[\w.-]+\/)*[\w.-]+\.(?:webp|avif|png|jpe?g)$/i, id);
      assert.ok(existsSync(join(process.cwd(), "public", image)), image);
    }
  }
});

test("Pill Dispenser and Qacademic render their dedicated covers in both locales", () => {
  const ids = ["pill-dispenser", "qacademic"];
  for (const locale of ["pt", "en"] as const) {
    const html = renderToStaticMarkup(
      <I18nProvider locale={locale}><ProjectCatalog projects={getLocalizedProjects(locale)} /></I18nProvider>,
    );
    for (const id of ids) {
      const card = html.match(new RegExp(`<article[^>]*data-project-id="${id}"[^>]*>([\\s\\S]*?)<\\/article>`))?.[1];
      assert.ok(card, id);
      assert.ok(card.includes(encodeURIComponent(`/ifmt/${id}.webp`)), id);
      assert.ok(!card.includes(encodeURIComponent(`/projects/${id}-1.webp`)), id);
    }
  }
});

test("professional cards pair the original screens and icons with localized case study summaries", () => {
  const covers = [
    { id: "capela", screen: "capela-life-plan", stack: "React Native · AWS Lambda" },
    { id: "ielb-plus", screen: "ielb-plus-library", stack: "MongoDB · AWS Lambda · Chromium" },
    { id: "int6", screen: "int6", stack: "Node.js · AsyncLocalStorage" },
  ];
  for (const locale of ["pt", "en"] as const) {
    const projects = getLocalizedProjects(locale);
    const html = renderToStaticMarkup(
      <I18nProvider locale={locale}><ProjectCatalog projects={projects} /></I18nProvider>,
    );
    for (const { id, screen, stack } of covers) {
      const project = projects.find((entry) => entry.id === id);
      assert.ok(project?.card, id);
      const card = html.match(new RegExp(`<article[^>]*data-project-id="${id}"[^>]*>([\\s\\S]*?)<\\/article>`))?.[1];
      assert.ok(card, id);
      assert.ok(card.includes(`src="/projects/${screen}.webp"`), id);
      assert.ok(card.includes(`src="/projects/${id}-icon.webp"`), id);
      assert.ok(card.includes(project.card.coverAlt), id);
      assert.ok(card.replaceAll("&amp;", "&").includes(project.card.subtitle), id);
      assert.ok(card.includes(project.tagline), id);
      assert.ok(card.includes(stack), id);
      assert.ok(card.includes(`id="project-details-${id}"`), id);
      assert.equal((card.match(/<a\b/g) ?? []).length, 1, id);
      assert.ok(card.includes(`href="/${locale}/Projects/${id}"`), id);
    }
    assert.ok(html.includes(locale === "pt" ? "Culto de domingo" : "Sunday service"));
    assert.ok(html.includes("Fluxo finalizado") && html.includes("Flujo finalizado"));
  }
});

test("localized catalog keeps the complete project data and renders the original detail destinations", () => {
  const metadata = getProjectMetadata();
  const expectedIds = metadata.map(({ id }) => id);
  for (const [id, expectedLinks] of Object.entries(ORIGINAL_PROFESSIONAL_LINKS)) {
    assert.deepEqual(metadata.find((project) => project.id === id)?.links, expectedLinks);
  }

  const resourcesByLocale: ProjectCatalogSource["copy"] = { pt: portuguese.entries, en: english.entries };
  for (const locale of ["pt", "en"] as const) {
    const localized = getLocalizedProjects(locale);
    assert.deepEqual(localized.map(({ id }) => id), expectedIds);

    for (const [index, project] of localized.entries()) {
      const { technologies, ...original } = metadata[index];
      const copy = resourcesByLocale[locale][project.id];
      assert.ok(copy, project.id);
      const { technologies: localizedTechnologies, ...localizedData } = project;
      const label = `${locale}/${project.id}`;
      assert.deepEqual(localizedData, { ...original, ...copy }, label);
      assert.equal(localizedTechnologies.length, technologies.length, label);
      for (const [position, technology] of localizedTechnologies.entries()) {
        assert.equal(technology.icon, technologies[position].icon, label);
        assert.equal(technology.description, copy.stackDescriptions[position], label);
      }

      const html = renderToStaticMarkup(
        <I18nProvider locale={locale}>
          <ProjectDetails project={project} onClose={() => undefined} />
        </I18nProvider>,
      );
      const hrefs = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)]
        .map((link) => link[1].replaceAll("&amp;", "&"));
      const expectedLinks = original.links.map(({ url }) => url);
      if (["capela", "ielb-plus", "int6"].includes(project.id)) expectedLinks.unshift(`/${locale}/Projects/${project.id}`);
      assert.deepEqual(hrefs, expectedLinks, label);
    }
  }
});

test("added catalog entries render in their sections with localized details and links", () => {
  const source = getGrowthCatalog();
  for (const locale of ["pt", "en"] satisfies ProjectLocale[]) {
    const projects = getLocalizedProjects(locale, source);
    const html = renderToStaticMarkup(
      <I18nProvider locale={locale}><ProjectCatalog projects={projects} /></I18nProvider>,
    );
    for (const { metadata, [locale]: copy } of GROWTH_FIXTURES) {
      const { id, classification, links } = metadata;
      const section = html.match(new RegExp(`<section[^>]*id="${classification}"[^>]*>([\\s\\S]*?)<\\/section>`))?.[1];
      assert.ok(section, classification);
      assert.equal(html.split(`data-project-id="${id}"`).length, 2);
      assert.equal(section.split(`data-project-id="${id}"`).length, 2);
      const card = section.match(new RegExp(`<article[^>]*data-project-id="${id}"[^>]*>([\\s\\S]*?)<\\/article>`))?.[1];
      assert.ok(card, `${locale}/${id}`);
      assert.ok(card.includes(copy.name) && card.includes(copy.description), `${locale}/${id}`);
      assert.ok(card.includes(`id="project-details-${id}"`));

      const matched = getProjectFromFragment(projects, `#${id}`);
      const project = projects.find((entry) => entry.id === id);
      assert.ok(project, id);
      assert.equal(matched, classification === "professional" ? project : undefined);
      const details = renderToStaticMarkup(
        <I18nProvider locale={locale}><ProjectDetails project={project} onClose={() => undefined} /></I18nProvider>,
      );
      assert.ok(details.includes(copy.name) && details.includes(copy.contribution));
      const ids = [...`${html}${details}`.matchAll(/\sid="([^"]+)"/g)].map(([, value]) => value);
      assert.equal(new Set(ids).size, ids.length, `${locale}/${id}: catalogue and dialog IDs must be distinct`);
      const titleId = details.match(/<dialog[^>]*aria-labelledby="([^"]+)"/)?.[1];
      const descriptionId = details.match(/<dialog[^>]*aria-describedby="([^"]+)"/)?.[1];
      assert.ok(titleId && details.includes(`<h2 id="${titleId}"`));
      assert.ok(descriptionId && details.includes(`<p id="${descriptionId}"`));
      const actions = [...details.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
        .map((action) => action[1]);
      assert.deepEqual(actions, links.map((link) => link.url));
      const labels = locale === "pt" ? portuguese.actions : english.actions;
      for (const link of links) assert.ok(details.includes(labels[link.kind]));
    }
    for (const fragment of ["", "#professional", "#learning", "#missing"]) {
      assert.equal(getProjectFromFragment(projects, fragment), undefined);
    }
  }
});

test("catalog rejects duplicate and reserved IDs and incomplete translations before rendering", () => {
  const source = getGrowthCatalog();
  const app = GROWTH_FIXTURES[0].metadata;
  assert.throws(() => getLocalizedProjects("pt", { ...source, metadata: [...source.metadata, app] }), /duplicate.+field-notes-app/i);
  for (const id of ["professional", "learning"]) {
    assert.throws(() => getLocalizedProjects("pt", { ...source, metadata: [{ ...app, id }] }), new RegExp(`reserved.+${id}`, "i"));
  }
  assert.throws(() => getLocalizedProjects("pt", {
    ...source, copy: { ...source.copy, en: { ...source.copy.en, [app.id]: undefined } },
  }), /missing.+en.+field-notes-app/i);
  assert.throws(() => getLocalizedProjects("en", {
    ...source, copy: { ...source.copy, pt: { ...source.copy.pt, [app.id]: undefined } },
  }), /missing.+pt.+field-notes-app/i);
});

test("active theme tokens meet text and keyboard focus contrast thresholds", () => {
  const getLuminance = (hex: string): number => {
    const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
    const linear = channels.map((channel) => {
      if (channel <= 0.04045) return channel / 12.92;
      return ((channel + 0.055) / 1.055) ** 2.4;
    });
    return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
  };
  const stylesheet = postcss.parse(readFileSync("src/app/globals.css", "utf8"));
  const light = new Map<string, string>();
  const systemDark = new Map<string, string>();
  const manualDark = new Map<string, string>();
  stylesheet.walkRules((rule) => {
    if (rule.selector === ":root" && rule.parent?.type === "root") {
      rule.walkDecls(/^--theme-/, (declaration) => { light.set(declaration.prop, declaration.value); });
    }
    if (rule.selector === ':root[data-theme="dark"]' && rule.parent?.type === "root") {
      rule.walkDecls(/^--theme-/, (declaration) => { manualDark.set(declaration.prop, declaration.value); });
    }
    if (rule.selector === ":root:not([data-theme])"
      && rule.parent?.type === "atrule"
      && rule.parent.params === "(prefers-color-scheme: dark)") {
      rule.walkDecls(/^--theme-/, (declaration) => { systemDark.set(declaration.prop, declaration.value); });
    }
  });

  const pairs = [
    ["ink", "page", 4.5],
    ["muted", "page", 4.5],
    ["card-ink", "card", 4.5],
    ["card-muted", "card", 4.5],
    ["card-ink", "inset", 4.5],
    ["card-muted", "inset", 4.5],
    ["card-ink", "accent", 4.5],
    ["card-ink", "accent-hover", 4.5],
    ["page-accent", "page", 4.5],
    ["card-label", "card", 4.5],
    ["detail", "card", 3],
    ["page-focus", "page", 3],
    ["card-focus", "card", 3],
    ["card-focus", "inset", 3],
  ] satisfies [string, string, number][];
  assert.equal(light.get("--theme-page"), "#EEE9DF");
  assert.equal(systemDark.get("--theme-page"), "#1B2632");
  assert.deepEqual(manualDark, systemDark);
  for (const theme of [light, new Map([...light, ...systemDark])]) {
    const getColor = (name: string): string => {
      const value = theme.get(`--theme-${name}`);
      assert.ok(value, name);
      const reference = value.match(/^var\((--theme-[\w-]+)\)$/)?.[1];
      const color = reference ? theme.get(reference) : value;
      assert.ok(color && /^#[\da-f]{6}$/i.test(color), name);
      return color;
    };
    for (const [foreground, surface, minimum] of pairs) {
      const first = getLuminance(getColor(foreground));
      const second = getLuminance(getColor(surface));
      const ratio = (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
      assert.ok(ratio >= minimum, `${foreground} on ${surface}: ${ratio.toFixed(2)}:1`);
    }
  }
});
