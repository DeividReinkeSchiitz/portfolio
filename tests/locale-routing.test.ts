import assert from "node:assert/strict";
import { spawn, type ChildProcessWithoutNullStreams } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import { extname, resolve } from "node:path";
import { after, before, test } from "node:test";
import sharp from "sharp";
import { getLegacyDestination } from "../src/app/[locale]/Projects/Components/CaseStudy/links";
import { getStudyCatalog, type StudyProject } from "../src/app/[locale]/Projects/studies";
import { getProjectMetadata } from "../src/app/[locale]/Projects/utils";
import type { Locale } from "../src/services/i18n/types";

const LOCALES = [
  { locale: "pt", language: "pt-BR", opposite: "en", resume: "/resume/curriculo.pdf" },
  { locale: "en", language: "en", opposite: "pt", resume: "/resume/resume.pdf" },
] satisfies { locale: Locale; language: string; opposite: Locale; resume: string }[];
const NAVIGATION = ["Home", "Projects", "Timeline", "Contact"];
const STUDIES = {
  capela: {
    performance: ["liturgia", "aviso"],
    arquitetura: ["lembrete", "publicacao"],
    plano: ["ordem-dos-eventos"],
    paginas: ["previa-pagina"],
  },
  "ielb-plus": {
    documentos: ["formatos"],
    arquitetura: ["fluxo-pdf"],
    paginacao: ["quebra-de-slide"],
    lotes: ["consultas", "importacao"],
    planos: ["participacao", "sequencia"],
  },
  int6: {
    idioma: ["idioma-api"],
    concorrencia: ["ordem-de-execucao"],
  },
} satisfies Record<StudyProject, Record<string, string[]>>;
const STUDY_PAGES = Object.entries(STUDIES).flatMap(([id, topics]) =>
  Object.keys(topics).map((slug) => `Projects/${id}/${slug}`),
);
const PAGES = [...NAVIGATION, "Projects/capela", "Projects/ielb-plus", "Projects/int6", ...STUDY_PAGES];
const PAGE_TITLES = {
  pt: ["Desenvolvedor Full Stack", "Projetos", "Experiência", "Contato", "Capela · Estudos de caso", "IELB+ · Estudos de caso", "INT6 · Estudos de caso"],
  en: ["Full Stack Developer", "Projects", "Experience", "Contact", "Capela · Case studies", "IELB+ · Case studies", "INT6 · Case studies"],
};
const CANONICAL_PATHS = LOCALES.flatMap(({ locale }) =>
  PAGES.map((page) => `/${locale}/${page}`),
);
const RETIRED_PROJECTS = ["Websites", "Mobiles", "Others"];
const REMOVED_PATHS = [
  ...PAGES.map((page) => `/${page}`),
  ...RETIRED_PROJECTS.map((page) => `/${page}`),
  ...LOCALES.flatMap(({ locale }) => RETIRED_PROJECTS.map((page) => `/${locale}/${page}`)),
];
const SITE_ORIGIN = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://schiitz.com").origin;
const SERVER_START_TIMEOUT_MS = 15_000;
const SERVER_EXIT_TIMEOUT_MS = 5_000;
const REQUEST_TIMEOUT_MS = 10_000;
const PROJECT_TITLES = {
  professional: ["Capela", "IELB+", "INT6"],
  learning: {
    pt: [
      "Pill Dispenser", "Qacademic", "Comportc", "Pacote NPM Window",
      "Painel administrativo", "Portfólio", "Twitter Clone", "Covid Data View",
      "Código C estruturado", "Template de Firebase Functions", "Template de Postgres e Node.js",
    ],
    en: [
      "Pill Dispenser", "Qacademic", "Comportc", "Window NPM Package",
      "Administrator Panel", "Portfolio", "Twitter Clone", "Covid Data View",
      "Structured C code", "Firebase Functions Template", "Postgres Node.js Template",
    ],
  },
};

let server: ChildProcessWithoutNullStreams;
let serverClosed: Promise<void>;
let serverOrigin: string;

before(async () => {
  server = spawn(process.execPath, [
    resolve("node_modules/next/dist/bin/next"), "start", "--hostname", "127.0.0.1", "--port", "0",
  ], { env: { ...process.env, FORCE_COLOR: "0", NODE_ENV: "production" } });
  serverClosed = new Promise((resolveClose) => server.once("close", () => resolveClose()));

  serverOrigin = await new Promise<string>((resolveOrigin, rejectStartup) => {
    let output = "";

    const cleanup = () => {
      clearTimeout(deadline);
      server.stdout.off("data", readStartup).resume();
      server.stderr.off("data", readStartup).resume();
      server.off("close", onClose);
      server.off("error", onError);
    };
    const onError = (error: Error) => {
      cleanup();
      rejectStartup(error);
    };
    const onClose = () => onError(new Error(`The production server exited before startup.\n${output}`));
    const readStartup = (chunk: Buffer) => {
      output += chunk.toString();
      const origin = output.match(/Local:\s+(http:\/\/127\.0\.0\.1:\d+)/)?.[1];
      if (!origin || !output.includes("Ready in")) return;
      cleanup();
      resolveOrigin(origin);
    };
    const deadline = setTimeout(
      () => onError(new Error(`Timed out waiting for the production server.\n${output}`)),
      SERVER_START_TIMEOUT_MS,
    );
    server.stdout.on("data", readStartup);
    server.stderr.on("data", readStartup);
    server.once("close", onClose);
    server.once("error", onError);
  });
});

after(async () => {
  if (!server) return;
  if (server.exitCode === null && server.signalCode === null) server.kill("SIGTERM");
  const deadline = setTimeout(() => server.kill("SIGKILL"), SERVER_EXIT_TIMEOUT_MS);
  try {
    await serverClosed;
  } finally {
    clearTimeout(deadline);
  }
});

const requestPage = (path: string, headers: Record<string, string> = {}) =>
  fetch(new URL(path, serverOrigin), {
    headers: { connection: "close", ...headers },
    redirect: "manual",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

const assertRedirect = async (path: string, destination: string, headers?: Record<string, string>) => {
  const response = await requestPage(path, headers);
  assert.equal(response.status, 307, path);
  const location = response.headers.get("location");
  assert.ok(location, `${path} has a Location header`);
  assert.equal(new URL(location, serverOrigin).href, new URL(destination, serverOrigin).href, path);
  await response.body?.cancel();
};

const getHtml = async (path: string, headers?: Record<string, string>) => {
  const response = await requestPage(path, headers);
  assert.equal(response.status, 200, path);
  return response.text();
};

const getAttribute = (tag: string, name: string) =>
  tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))?.[1];

const decodeHtml = (value: string) => value
  .replaceAll("&#x27;", "'")
  .replaceAll("&quot;", '"')
  .replaceAll("&lt;", "<")
  .replaceAll("&gt;", ">")
  .replaceAll("&amp;", "&");

test("distributable assets exclude the GT Planar trial font", async () => {
  const digest = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
  const trialArchive = "4382a3ddd24af95514f72a80a7d697096f4d682468908d4b8f0f0e735fab993e";
  const trialFont = "f58159ab0ecfb6a869c108b0020d58a56a68ed276223d65cb2954166a0d9728b";
  const fontFiles = {
    "Righteous-Regular.ttf": "2ffb3fe5c27d7e6571210b800448c4e234e651b46c6b4426c1bb567e5341348a",
    "Raleway.ttf": "f04a1ea652e8da037c2480e0e52f439873384d0c9e7f049df553b658235759bb",
  };
  for (const [file, expectedHash] of Object.entries(fontFiles)) {
    assert.equal(digest(await readFile(resolve("src/app/fonts", file))), expectedHash, file);
  }
  const approvedFonts = new Set(Object.values(fontFiles));
  const fontSignatures = new Set(["00010000", "4f54544f", "774f4646", "774f4632", "74746366"]);
  const isFont = (bytes: Buffer) => fontSignatures.has(bytes.subarray(0, 4).toString("hex"));
  const inspectedFonts = new Set<string>();

  const checkFont = (bytes: Buffer, file: string) => {
    const hash = digest(bytes);
    assert.notEqual(hash, trialFont, file);
    // Verify bytes to catch fonts renamed or repackaged for distribution.
    assert.ok(approvedFonts.has(hash), `Unapproved font asset: ${file}`);
    inspectedFonts.add(hash);
  };

  for (const directory of ["public", "build/static", "build/server"]) {
    for (const file of await readdir(directory, { recursive: true, withFileTypes: true })) {
      if (!file.isFile()) continue;
      const path = resolve(file.parentPath, file.name);
      const bytes = await readFile(path);
      const extension = extname(path).toLowerCase();
      if (isFont(bytes) || /\.(?:otf|ttf|woff2?|ttc|eot)$/.test(extension)) checkFont(bytes, path);
      if (bytes.subarray(0, 2).toString() === "PK" || extension === ".zip") {
        assert.notEqual(digest(bytes), trialArchive, path);
        assert.ok(!bytes.includes(Buffer.from("GT-Planar-Regular-Trial")), path);
      }
      if (!/\.(?:js|css|json|html?|rsc|txt|svg)$/.test(extension)) continue;
      for (const [, mime, encoded] of bytes.toString("utf8").matchAll(/data:([\w./+-]+);base64,([\w+/=]+)/g)) {
        const embedded = Buffer.from(encoded, "base64");
        if (mime.includes("font") || isFont(embedded)) checkFont(embedded, path);
        assert.notEqual(digest(embedded), trialArchive, path);
      }
    }
  }
  assert.ok(inspectedFonts.has(fontFiles["Righteous-Regular.ttf"]), "The distributed build includes Righteous");
});

const assertNotFound = async (path: string) => {
  const response = await requestPage(path, {
    cookie: "portfolio-locale=en",
    "accept-language": "pt-BR",
  });
  assert.equal(response.status, 404, path);
  assert.equal(response.headers.get("location"), null, path);
  const html = await response.text();
  assert.match(html, /<h1\b[^>]*>404<\/h1>/, path);
  assert.match(html, /<h2\b[^>]*>This page could not be found\.<\/h2>/, path);
};

test("root prioritizes both valid preference cookies", async () => {
  await assertRedirect("/", "/pt/Home", {
    cookie: "portfolio-locale=pt",
    "accept-language": "en-US",
  });
  await assertRedirect("/", "/en/Home", {
    cookie: "portfolio-locale=en",
    "accept-language": "pt-BR",
  });
});

test("root negotiates supported browser languages by quality", async () => {
  await assertRedirect("/", "/en/Home", { "accept-language": "fr,pt;q=0.4,en-US;q=0.9" });
  await assertRedirect("/", "/pt/Home", {
    cookie: "portfolio-locale=invalid",
    "accept-language": "pt-BR,en;q=0.5",
  });
});

test("root falls back to Portuguese when no language is acceptable", async () => {
  await assertRedirect("/", "/pt/Home");
  await assertRedirect("/", "/pt/Home", { "accept-language": "es-ES,en;q=0,pt;q=0" });
});

test("entry redirects preserve the query string", async () => {
  await assertRedirect("/?ref=portfolio", "/en/Home?ref=portfolio", { cookie: "portfolio-locale=en" });
  await assertRedirect("/pt?ref=portfolio", "/pt/Home?ref=portfolio", { cookie: "portfolio-locale=en" });
  await assertRedirect("/en?ref=portfolio", "/en/Home?ref=portfolio", { cookie: "portfolio-locale=pt" });
  const response = await requestPage("/en/?ref=one%20two&ref=three%2Ffour&empty=&literal=%2B");
  assert.equal(response.status, 307);
  const location = response.headers.get("location");
  assert.ok(location);
  const destination = new URL(location, serverOrigin);
  assert.equal(destination.pathname, "/en/Home");
  assert.deepEqual([...destination.searchParams], [
    ["ref", "one two"], ["ref", "three/four"], ["empty", ""], ["literal", "+"],
  ]);
  await response.body?.cancel();
});

test("all canonical pages send their own HTML language", async () => {
  for (const { locale, language, opposite } of LOCALES) {
    for (const [index, page] of PAGES.entries()) {
      const path = `/${locale}/${page}`;
      const html = await getHtml(path, {
        cookie: `portfolio-locale=${opposite}`,
        "accept-language": opposite === "pt" ? "pt-BR" : "en-US",
      });
      const htmlTag = html.match(/<html\b[^>]*>/)?.[0];
      assert.ok(htmlTag, path);
      assert.equal(getAttribute(htmlTag, "lang"), language, path);
      if (!STUDY_PAGES.includes(page)) {
        assert.ok(html.includes(`<title>${PAGE_TITLES[locale][index]} | Deivid Reinke Schiitz</title>`), path);
      }
      const navigation = html.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/)?.[0];
      assert.ok(navigation, path);
      for (const destination of NAVIGATION) {
        assert.ok(navigation.includes(`href="/${locale}/${destination}"`), path);
      }
    }
  }
});

test("all canonical pages are prerendered", async () => {
  const manifest: { routes: Record<string, object> } = JSON.parse(
    await readFile("build/prerender-manifest.json", "utf8"),
  );
  for (const path of CANONICAL_PATHS) assert.ok(Object.hasOwn(manifest.routes, path), path);
});

test("direct links leave the existing language preference intact", async () => {
  for (const { locale, opposite } of LOCALES) {
    const headers = {
      cookie: `portfolio-locale=${opposite}`,
      "sec-fetch-dest": "document",
    };
    const path = `/${locale}/Projects`;
    const response = await requestPage(path, headers);
    assert.equal(response.status, 200, path);
    assert.ok(response.headers.getSetCookie().every((cookie) => !cookie.startsWith("portfolio-locale=")), path);
    await response.body?.cancel();
    await assertRedirect("/", `/${opposite}/Home`, headers);
  }
});

test("all pages publish matching canonical and alternate links", async () => {
  for (const path of CANONICAL_PATHS) {
    const html = await getHtml(path);
    const links = html.match(/<link\b[^>]*>/g) ?? [];
    const canonical = links.filter((tag) => getAttribute(tag, "rel") === "canonical");
    assert.deepEqual(canonical.map((tag) => getAttribute(tag, "href")), [`${SITE_ORIGIN}${path}`], path);

    const page = path.split("/").slice(2).join("/");
    for (const { locale, language } of LOCALES) {
      const alternate = links.filter((tag) =>
        getAttribute(tag, "rel") === "alternate" && getAttribute(tag, "hreflang") === language,
      );
      assert.deepEqual(alternate.map((tag) => getAttribute(tag, "href")), [`${SITE_ORIGIN}/${locale}/${page}`], path);
    }
  }
});

test("sitemap and robots expose the localized canonical routes", async () => {
  const sitemap = await getHtml("/sitemap.xml");
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((entry) => entry[1]);
  assert.deepEqual(locations.sort(), CANONICAL_PATHS.map((path) => `${SITE_ORIGIN}${path}`).sort());

  const robots = await getHtml("/robots.txt");
  assert.ok(robots.split(/\r?\n/).includes(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`));
});

test("localized resume links resolve to both public PDFs", async () => {
  for (const { locale, resume } of LOCALES) {
    const path = `/${locale}/Home`;
    const html = await getHtml(path);
    const links = html.match(/<a\b[^>]*>/g) ?? [];
    const resumeLinks = links.map((tag) => getAttribute(tag, "href"))
      .filter((href) => href?.startsWith("/resume/"));
    assert.deepEqual(resumeLinks, [resume], path);
    assert.match(links.find((tag) => getAttribute(tag, "href") === resume) ?? "", /\sdownload(?:=|[ >])/);

    const response = await requestPage(resume);
    assert.equal(response.status, 200, resume);
    assert.match(response.headers.get("content-type") ?? "", /^application\/pdf(?:$|;)/, resume);
    const contents = Buffer.from(await response.arrayBuffer());
    assert.equal(contents.subarray(0, 5).toString(), "%PDF-", resume);
  }
});

test("home presents backend, AWS and mobile expertise in both languages", async () => {
  const descriptions = {
    pt: ["Desenvolvedor Full Stack", "Backend, AWS e aplicações móveis"],
    en: ["Full Stack Developer", "Backend, AWS and mobile apps"],
  };
  for (const [locale, expected] of Object.entries(descriptions)) {
    const html = await getHtml(`/${locale}/Home`);
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(main, locale);
    assert.match(main, /<h1\b[^>]*>Deivid Reinke Schiitz<\/h1>/);
    for (const description of expected) assert.ok(main.includes(description), `${locale}: ${description}`);
    const technologies = [...main.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)]
      .map(([, item]) => item.replace(/<[^>]+>/g, "").trim());
    for (const technology of ["TypeScript", "Node.js", "NestJS", "AWS", "React Native", "C", "Docker", "Git", "CI/CD"]) {
      assert.ok(technologies.includes(technology), `${locale}: ${technology}`);
    }
    const description = html.match(/<meta name="description"[^>]*>/)?.[0];
    assert.ok(description?.includes("AWS") && description.includes("React Native"), locale);
    assert.doesNotMatch(main, /Atuação na Fleye|Work at Fleye|Projetos em destaque|Featured projects|data-featured-project-id|data-project-id/);
  }
});

test("home leads with localized case studies and keeps the resume as the second action", async () => {
  for (const { locale, resume } of LOCALES) {
    const html = await getHtml(`/${locale}/Home`);
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(main, locale);
    const [cases, download] = [...main.matchAll(/(<a\b[^>]*>)([\s\S]*?)<\/a>/g)];
    assert.ok(cases && download, locale);
    assert.equal(getAttribute(cases[1], "href"), `/${locale}/Projects#professional`);
    assert.ok(cases[2].includes(locale === "pt" ? "Ver estudos de caso" : "View case studies"));
    assert.equal(getAttribute(download[1], "href"), resume);
    const projects = await getHtml(`/${locale}/Projects`);
    assert.match(projects, /<section\b[^>]*\bid="professional"/);
    assert.doesNotMatch(projects, /<dialog\b[^>]*\bopen(?:[ =>])/);
  }
});

const getMain = (html: string) => {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main);
  return main;
};

test("each professional card opens a short localized index with one link per topic", async () => {
  for (const { locale } of LOCALES) {
    const catalog = await getHtml("/" + locale + "/Projects");
    for (const [id, topics] of Object.entries(STUDIES)) {
      const path = "/" + locale + "/Projects/" + id;
      const card = catalog.match(new RegExp('<article\\b[^>]*data-project-id="' + id + '"[\\s\\S]*?</article>'))?.[0];
      assert.ok(card && card.includes('href="' + path + '"'), path);
      assert.ok(card.includes('aria-haspopup="dialog"'));
      assert.ok(card.includes(locale === "pt" ? "Ver estudos de caso" : "View case studies"));
      if (id === "ielb-plus") {
        assert.ok(card.includes(locale === "pt" ? "2.000" : "2,000"));
        assert.ok(card.includes(locale === "pt" ? "20 consultas" : "20 MongoDB queries"));
      }

      const main = getMain(await getHtml(path));
      assert.ok(main.includes('href="/' + locale + '/Projects#professional"'));
      assert.ok(main.includes('href="/' + locale + '/Contact"'));
      assert.doesNotMatch(main, /<(figure|article|dl)\b/);
      const links = main.match(/<nav\b[\s\S]*?<\/nav>/)?.[0].match(/<a\b[^>]*>/g) ?? [];
      assert.deepEqual(links.map((tag) => getAttribute(tag, "href")),
        Object.keys(topics).map((slug) => path + "/" + slug));
    }
  }
});

test("each topic has its own heading, shareable demos and adjacent links within the project", async () => {
  for (const { locale } of LOCALES) {
    const catalog = getStudyCatalog(locale);
    for (const id of Object.keys(STUDIES) as StudyProject[]) {
      const topics = STUDIES[id];
      const index = "/" + locale + "/Projects/" + id;
      const page = getMain(await getHtml(index));
      const project = page.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, "");
      const labels = [...page.matchAll(/<li\b[^>]*>[\s\S]*?<strong>([^<]+)<\/strong>/g)].map(([, label]) => label);
      const slugs = Object.keys(topics);
      for (const [position, [slug, anchors]] of Object.entries(topics).entries()) {
        const path = index + "/" + slug;
        const html = await getHtml(path);
        const main = getMain(html);
        assert.equal((main.match(/<h1\b/g) ?? []).length, 1, path);
        assert.ok(html.includes("<title>" + labels[position] + " · " + project + " | Deivid Reinke Schiitz</title>"), path);
        assert.ok(main.includes('href="' + index + '"'));
        assert.ok(main.includes('href="/' + locale + '/Contact"'));
        const links = main.match(/<a\b[^>]*>/g) ?? [];
        for (const [rel, target] of [["prev", slugs[position - 1]], ["next", slugs[position + 1]]]) {
          const link = links.find((tag) => getAttribute(tag, "rel") === rel);
          assert.equal(link && getAttribute(link, "href"), target && index + "/" + target, path);
        }

        const demos = [...main.matchAll(/(<figure\b[^>]*>)([\s\S]*?)<\/figure>/g)];
        assert.deepEqual(demos.map(([, tag]) => getAttribute(tag, "id")), anchors, path);
        for (const [, tag, demo] of demos) {
          const anchor = getAttribute(tag, "id");
          assert.ok(anchor && main.split('id="' + anchor + '"').length === 2, tag);
          const legacy = getLegacyDestination({ index, topics: catalog[id].topics }, { hash: "#" + anchor, search: "" });
          assert.equal(legacy, path + "#" + anchor);
          assert.ok(demo.includes(locale === "pt" ? 'aria-label="Copiar link' : 'aria-label="Copy link'), anchor);
        }

        if (["capela/arquitetura", "ielb-plus/lotes", "int6/concorrencia"].includes(id + "/" + slug)) {
          const summary = main.match(/<dl\b[^>]*>([\s\S]*?)<\/dl>/)?.[1];
          assert.ok(summary && summary.includes(locale === "pt" ? "Decisão" : "Decision"), path);
          assert.equal(summary.match(/<dd>/g)?.length, 3, path);
        }
      }
    }
  }
});

test("each project index and topic publishes its own localized static sharing image", async () => {
  for (const { locale } of LOCALES) {
    for (const page of PAGES.filter((path) => path.startsWith("Projects/"))) {
      const path = "/" + locale + "/" + page;
      const html = await getHtml(path);
      const meta = html.match(/<meta\b[^>]*>/g) ?? [];
      const value = (key: string) => {
        const tag = meta.find((tag) => (getAttribute(tag, "property") ?? getAttribute(tag, "name")) === key);
        return getAttribute(tag ?? "", "content");
      };
      const imagePath = "/share/" + page.split("/").slice(1).join("-") + "-" + locale + ".jpg";
      assert.equal(value("og:url"), SITE_ORIGIN + path);
      assert.equal(value("og:image"), SITE_ORIGIN + imagePath);
      assert.equal(value("twitter:image"), value("og:image"));
      assert.equal(value("twitter:card"), "summary_large_image");
      assert.ok(value("og:image:alt")?.includes(value("og:title")?.split(" | ")[0] ?? "missing title"));
      const response = await requestPage(imagePath);
      assert.equal(response.status, 200);
      const image = await sharp(await response.arrayBuffer()).metadata();
      assert.deepEqual([image.format, image.width, image.height], ["jpeg", 1200, 630]);
    }
  }
});

test("INT6 separates installation language from concurrent request contexts", async () => {
  for (const { locale } of LOCALES) {
    const path = "/" + locale + "/Projects/int6/";
    const language = getMain(await getHtml(path + "idioma"));
    const concurrency = getMain(await getHtml(path + "concorrencia"));
    const labels = locale === "pt" ? ["Um idioma por instalação", "Consultas", "Legado"]
      : ["One language per installation", "Requests", "Legacy"];
    for (const label of [...labels, "MongoDB", "Content-Language"]) assert.ok(language.includes(label), label);
    assert.ok(language.includes('lang="pt-BR">Fluxo finalizado'));
    assert.ok(language.includes('lang="es">Flujo finalizado'));
    const controls = locale === "pt" ? ["Idioma global", "Contextos isolados"] : ["Global language", "Isolated contexts"];
    for (const label of [...controls, "AsyncLocalStorage"]) assert.ok(concurrency.includes(label), label);
  }
});

test("IELB+ keeps PDF generation, batch imports and reading plans on their respective pages", async () => {
  for (const { locale } of LOCALES) {
    const path = "/" + locale + "/Projects/ielb-plus/";
    const documents = getMain(await getHtml(path + "documentos"));
    const architecture = getMain(await getHtml(path + "arquitetura"));
    const pagination = getMain(await getHtml(path + "paginacao"));
    assert.ok(documents.includes(locale === "pt" ? "Congregação" : "Congregation"));
    assert.ok(pagination.includes(locale === "pt" ? "Falas curtas" : "Short responses"));
    assert.equal((pagination.match(/type="range"/g) ?? []).length, 1);
    const labels = locale === "pt"
      ? ["Gerar PDF", "Abrir PDF", "Falha na renderização"]
      : ["Generate PDF", "Open PDF", "Rendering failure"];
    for (const label of [...labels, "AWS Lambda", "Chromium", "Amazon S3", "AWS CDK"]) {
      assert.ok(architecture.includes(label), label);
    }
    const imports = getMain(await getHtml(path + "lotes"));
    assert.ok(imports.includes('id="retomada"'));
    const controls = locale === "pt"
      ? ["2.000", "Prévia", "Falha", "Retomada", "Conflito", "Sem confirmação"]
      : ["2,000", "Dry run", "Failure", "Resume", "Conflict", "Unconfirmed"];
    for (const label of [...controls, "NestJS", "MongoDB", "CSV", "JSONL", "$in"]) assert.ok(imports.includes(label), label);
    assert.ok(imports.includes('max="2000"'));
    assert.equal((imports.match(/type="range"/g) ?? []).length, 1);

    const plans = getMain(await getHtml(path + "planos"));
    assert.ok(plans.includes('id="continuar"'));
    const planLabels = locale === "pt"
      ? ["Planos de leitura", "4 pedidos", "Reenvio", "Saída", "Retorno", "Falha", "Restaurar exemplo", "O descanso"]
      : ["Reading plans", "4 requests", "Retry", "Leave", "Resume", "Failure", "Reset example", "Rest"];
    for (const label of [...planLabels, "HTTP 201", "MongoDB"]) assert.ok(plans.includes(label), label);
    assert.equal((plans.match(/role="switch"/g) ?? []).length, 5);
    assert.equal((plans.match(/aria-checked="true"/g) ?? []).length, 3);
  }
});

test("Capela separates performance, AWS and reminder diagrams and preserves the original screens", async () => {
  for (const { locale } of LOCALES) {
    const path = "/" + locale + "/Projects/capela";
    const index = getMain(await getHtml(path));
    const performance = getMain(await getHtml(path + "/performance"));
    const architecture = getMain(await getHtml(path + "/arquitetura"));
    const plan = getMain(await getHtml(path + "/plano"));
    assert.ok(performance.includes(locale === "pt" ? "Performance e estabilidade mobile" : "Mobile performance and stability"));
    assert.ok(performance.includes("/projects/capela-liturgy.webp"));
    assert.ok(plan.includes("/projects/capela-life-plan.webp"));
    for (const image of ["prayers", "novenas"]) assert.ok(index.includes("/projects/capela-" + image + ".webp"));
    for (const service of ["API Gateway", "AWS Lambda", "MongoDB Atlas", "Amazon SNS", "Amazon SQS", "EventBridge Scheduler", "AWS CDK"]) {
      assert.ok(architecture.includes(service), service);
    }
    const scenarios = locale === "pt"
      ? ["Envio normal", "Prática concluída", "Falha persistente"]
      : ["Normal delivery", "Already completed", "Persistent failure"];
    for (const label of scenarios) assert.ok(architecture.includes(label), label);
  }
});

test("Capela links the editorial workflow to the current scheduled publishing design within AWS", async () => {
  for (const { locale } of LOCALES) {
    const path = "/" + locale + "/Projects/capela";
    const aws = getMain(await getHtml(path + "/arquitetura"));
    const pages = getMain(await getHtml(path + "/paginas"));
    assert.ok(aws.includes('href="#scheduled-update"'));
    assert.ok(pages.includes('href="' + path + '/arquitetura#scheduled-update"'));
    const flow = aws?.match(/id="scheduled-update"[\s\S]*?<figure\b([\s\S]*?)<\/figure>/)?.[1];
    assert.ok(flow);
    const [before, after, title] = locale === "pt"
      ? ["Antes", "Depois", "Injeção de dependência"]
      : ["Before", "After", "Dependency injection"];
    assert.match(flow, new RegExp(`<button[^>]*aria-pressed="false"[^>]*>${before}</button>`));
    assert.match(flow, new RegExp(`<button[^>]*aria-pressed="true"[^>]*>${after}</button>`));
    assert.ok(flow.includes(title));
    assert.match(flow, /EventBridge Scheduler[\s\S]*NestJS[\s\S]*MongoDB/);
    assert.equal((flow.match(/<li\b/g) ?? []).length, 3);
  }
});

test("timeline links all eight cards and opens only the current role in the professional section", async () => {
  const groups = {
    professional: ["fleye", "brbyte", "azon"],
    education: ["ufms", "ifmt-engineering", "ifmt-technician"],
    training: ["santander-coders", "influx"],
  };
  for (const { locale } of LOCALES) {
    const html = await getHtml(`/${locale}/Timeline`);
    const timeline = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(timeline, locale);
    const nav = timeline.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(nav, locale);
    assert.deepEqual([...nav.matchAll(/<a\b[^>]*>/g)].map(([tag]) => getAttribute(tag, "href")),
      Object.values(groups).flat().map((anchor) => "#" + anchor));
    assert.equal((nav.match(/aria-current="step"/g) ?? []).length, 1);
    assert.match(nav, /href="#fleye"[^>]*aria-current="step"/);
    assert.doesNotMatch(timeline, /aria-haspopup="dialog"/);
    for (const [key, anchors] of Object.entries(groups)) {
      const group: string | undefined = timeline.match(new RegExp(`<ol[^>]*id="timeline-${key}"[^>]*>`))?.[0];
      const button: string | undefined = nav.match(new RegExp(`<button[^>]*aria-controls="timeline-${key}"[^>]*>`))?.[0];
      assert.ok(group && button, key);
      assert.equal(group.includes("hidden"), key !== "professional");
      assert.equal(getAttribute(button, "aria-pressed"), String(key === "professional"));
      for (const anchor of anchors) {
        const toggle: string | undefined = timeline.match(new RegExp(`<button[^>]*aria-controls="${anchor}-content"[^>]*>`))?.[0];
        const panel: string | undefined = timeline.match(new RegExp(`<div[^>]*id="${anchor}-content"[^>]*>`))?.[0];
        assert.ok(toggle && panel && timeline.includes(`<article id="${anchor}"`), anchor);
        assert.equal(getAttribute(toggle, "aria-expanded"), String(anchor === "fleye"));
        assert.equal(panel.includes("hidden"), anchor !== "fleye");
      }
    }
  }
});

test("experience pairs each Fleye contribution with its localized case study and cover", async () => {
  const cases = [
    ["capela", "capela-life-plan", "64%"],
    ["ielb-plus", "ielb-plus-library", "MongoDB"],
    ["int6", "int6", "AsyncLocalStorage"],
  ];

  for (const { locale } of LOCALES) {
    const html = await getHtml(`/${locale}/Timeline`);
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
    assert.ok(heading, locale);
    const title = heading.replace(/<[^>]*>/g, " ").trim().replace(/\s+/g, " ");
    assert.equal(title, locale === "pt" ? "Minha trajetória" : "My journey");

    const fleye = html.match(/<article\b[^>]*aria-labelledby="fleye-title"[^>]*>([\s\S]*?)<\/article>/)?.[1];
    assert.ok(fleye && fleye.includes("Fleye"), locale);
    assert.ok(fleye.includes(locale === "pt" ? "Desenvolvedor Full Stack" : "Full-Stack Developer"));
    const highlights = fleye.split("<button")[0];
    assert.ok(highlights.includes(locale === "pt" ? "350 mil+" : "350K+"));
    assert.match(highlights, /64%[\s\S]*iOS/);
    assert.match(fleye, /aria-controls="fleye-role"[\s\S]*Pactum[\s\S]*56%/);
    const rows = [...fleye.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)];
    assert.equal(rows.length, cases.length);
    for (const [index, [id, image, evidence]] of cases.entries()) {
      const row = rows[index][1];
      const toggle = row.match(/<button\b[^>]*>/)?.[0];
      assert.ok(toggle, id);
      assert.equal(getAttribute(toggle, "aria-expanded"), "false");
      assert.equal(getAttribute(toggle, "aria-controls"), "fleye-" + id);
      const panel = row.match(/<div\b[^>]*\bid="fleye-[^"]+"[^>]*>/)?.[0];
      assert.ok(panel && panel.includes("hidden"), id);
      assert.equal(getAttribute(panel, "id"), getAttribute(toggle, "aria-controls"));
      const summary = row.slice(0, row.indexOf(panel));
      assert.ok(summary.includes("/projects/" + id + "-icon.webp"), id);
      const details = row.slice(row.indexOf(panel));
      assert.ok(details.includes("/projects/" + image + ".webp"), id);
      assert.ok(details.includes(evidence), id);
      const link = details.match(/<a\b[^>]*>/)?.[0];
      assert.ok(link, id);
      assert.equal(getAttribute(link, "href"), "/" + locale + "/Projects/" + id);
      assert.ok(details.includes(locale === "pt" ? "Ver estudos de caso" : "View case studies"));
    }
  }
});

function checkIllustratedExperience(
  card: string,
  locale: Locale,
  contributions: [title: string, context: string, detail: string][],
  technologies: string[],
) {
  const rows = [...card.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)];
  assert.equal(rows.length, contributions.length);
  const summaries = rows.map(([, row], index) => {
    const [title, context, detail] = contributions[index];
    const button = row.match(/<button\b[^>]*>/)?.[0];
    const panel = row.match(/<div\b[^>]*\bid="[^"]+"[^>]*>/)?.[0];
    assert.ok(button && panel && panel.includes("hidden"), title);
    assert.equal(getAttribute(button, "aria-expanded"), "false");
    assert.equal(getAttribute(button, "aria-controls"), getAttribute(panel, "id"));
    assert.ok(row.slice(row.indexOf(panel)).includes(detail), title);

    const summary = row.slice(0, row.indexOf(panel));
    assert.ok(summary.includes(title) && summary.includes(context), title);
    return row.replace(/<[^>]+>/g, "");
  });
  const footer = card.split("<footer")[1];
  const stack = [...card.split("<button")[0].matchAll(/<li\b[^>]*>([^<]+)<\/li>/g)].map((match) => match[1]);
  assert.deepEqual(stack, technologies);
  assert.ok(footer.includes(locale === "pt" ? "Mais sobre a função" : "More about my role"));
  assert.ok(footer.includes(locale === "pt" ? "Principais responsabilidades" : "Key responsibilities"));
  assert.ok(footer.includes(locale === "pt" ? "Conquistas" : "Achievements"));
  assert.match(footer, /aria-controls="(azon|brbyte)-role"/);
  return summaries;
}

test("BrByte shows three localized contributions, the C backend and the role details", async () => {
  for (const { locale } of LOCALES) {
    const html = await getHtml(`/${locale}/Timeline`);
    const card = html.match(/<article\b[^>]*aria-labelledby="brbyte-title"[^>]*>([\s\S]*?)<\/article>/)?.[1];
    assert.ok(card && card.includes("BrByte"), locale);
    assert.ok(card.includes(locale === "pt" ? "Desenvolvedor de Software Júnior" : "Junior Software Developer"));
    assert.ok(card.includes(locale === "pt" ? "backend inteiramente escrito em C" : "backend written entirely in C"));
    assert.doesNotMatch(card, /node\.?js/i);

    checkIllustratedExperience(card, locale, [
      [locale === "pt" ? "Monitoramento de rede" : "Network monitoring", "Controllr", "React Native"],
      [locale === "pt" ? "Backend em C" : "Backend in C", "PostgreSQL", locale === "pt" ? "estruturas de dados em C" : "data structures in C"],
      [locale === "pt" ? "Redes e servidores" : "Networks and servers", "Linux", "SSH"],
    ], ["C", "PostgreSQL", "Linux", "TypeScript", "React", "React Native"]);
  }
});

test("Azon distinguishes WordPress sites from more complex React and Node.js applications in the project details", async () => {
  for (const { locale } of LOCALES) {
    const html = await getHtml(`/${locale}/Timeline`);
    const card = html.match(/<article\b[^>]*aria-labelledby="azon-title"[^>]*>([\s\S]*?)<\/article>/)?.[1];
    assert.ok(card && card.includes("Azon"), locale);
    assert.ok(card.includes(locale === "pt" ? "Jan 2020 – Abr 2021" : "Jan 2020 – Apr 2021"));
    assert.ok(card.includes(locale === "pt" ? "Desenvolvedor Web" : "Web Developer"));
    assert.ok(card.includes(locale === "pt" ? "mais de 10 sites e projetos" : "more than 10 websites and projects"));

    const [websites, applications] = checkIllustratedExperience(card, locale, [
      [locale === "pt" ? "Sites institucionais" : "Business websites", "WordPress", locale === "pt" ? "navegação" : "navigation"],
      [locale === "pt" ? "Aplicações sob medida" : "Custom applications", "Full stack", "NoSQL"],
      [locale === "pt" ? "Publicação e hospedagem" : "Deployment and hosting", "cPanel", "Firebase"],
    ], ["React", "Node.js", "TypeScript", "WordPress", "Firebase", "Figma"]);
    assert.match(websites, /Figma.*WordPress/);
    assert.doesNotMatch(websites, /React|Node\.js/);
    assert.match(applications, locale === "pt"
      ? /aplicações mais complexas.*interface em React.*backend em Node\.js/
      : /more complex applications.*frontend in React.*backend in Node\.js/);
    assert.doesNotMatch(applications, /WordPress/);
  }
});

test("UFMS exposes each study with its corresponding source and diagrams in both languages", async () => {
  for (const { locale } of LOCALES) {
    const pt = locale === "pt";
    const html = await getHtml(`/${locale}/Timeline`);
    const card = html.match(/<article\b[^>]*aria-labelledby="ufms-title"[^>]*>([\s\S]*?)<\/article>/)?.[1];
    assert.ok(card, locale);
    const text = (markup: string) => decodeHtml(markup.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ");
    assert.match(text(card), pt ? /1º lugar no vestibular da UFMS/ : /1st in the UFMS entrance exam/);
    assert.ok(card.includes(pt ? "Ciência da Computação" : "Computer Science"));
    assert.ok(card.includes("https://github.com/DeividReinkeSchiitz/vm"));
    const rows = [...card.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)];
    const expected = [
      ["integra2026", "PIBIC", "https://integra.ufms.br/programacao-presencial-das-sessoes-tecnicas-2026/#:~:text=PYOGS.150826", "A → C → D"],
      ["sbpo", "PIBIC", `https://proceedings.science/proceedings/sbpo-2026/paper/232651?lang=${pt ? "pt-br" : "en"}`, "Hoshino"],
      ["integra2025", "PIVIC", "https://integra.ufms.br/files/2025/12/Anais-do-Integra-2025.pdf#page=829", pt ? "7.059 → 7.053" : "7,059 → 7,053"],
      ["thesis", "SCIP", "https://repositorio.ufms.br/handle/123456789/14672", pt ? "393,38" : "393.38"],
    ];
    assert.equal(rows.length, expected.length);
    for (const [index, [key, topic, source, evidence]] of expected.entries()) {
      const row = rows[index][1];
      const panel = row.match(/<div\b[^>]*\bid="[^"]+"[^>]*>/)?.[0];
      assert.ok(panel && panel.includes("hidden"), key);
      const summary = row.slice(0, row.indexOf(panel));
      const button = summary.match(/<button\b[^>]*>/)?.[0];
      assert.ok(button && summary.includes(topic), key);
      assert.equal(getAttribute(button, "aria-expanded"), "false");
      assert.equal(getAttribute(button, "aria-controls"), `ufms-${key}`);
      assert.equal(getAttribute(panel, "id"), getAttribute(button, "aria-controls"));
      assert.ok(summary.includes('viewBox="0 0 244 184"'), key);
      assert.equal(getAttribute(row.match(/<a\b[^>]*>/)?.[0] ?? "", "href"), source);
      assert.ok(text(row).includes(evidence), key);
      assert.ok(row.includes("<figure"), key);
      if (key !== "integra2025") {
        assert.equal((row.match(/aria-pressed="true"/g) ?? []).length, 1);
        assert.equal((row.match(/aria-pressed="false"/g) ?? []).length, 1);
      }
    }
  }
});

test("IFMT keeps the congress and both paper links within Engineering only", async () => {
  for (const { locale } of LOCALES) {
    const pt = locale === "pt";
    const html = await getHtml(`/${locale}/Timeline`);
    const engineering = html.match(/<article\b[^>]*aria-labelledby="ifmt-engineering-title"[^>]*>([\s\S]*?)<\/article>/)?.[1];
    const technical = html.match(/<article\b[^>]*aria-labelledby="ifmt-technician-title"[^>]*>([\s\S]*?)<\/article>/)?.[1];
    assert.ok(engineering && technical, locale);
    const text = (markup: string) => decodeHtml(markup.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ");
    assert.match(text(engineering), pt ? /interrompi a graduação/ : /left the program/);
    assert.doesNotMatch(technical, /CONEMI|401069|multirrotor/i);

    const panel = engineering.match(/<div\b[^>]*id="ifmt-conemi"[^>]*>/)?.[0];
    assert.ok(panel && panel.includes("hidden"), locale);
    const paper = engineering.slice(engineering.indexOf(panel));
    const headings = [...paper.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g)].map(([, value]) => text(value));
    const congress = pt
      ? "XXI Congresso Internacional de Engenharia Mecânica e Industrial"
      : "21st International Congress on Mechanical and Industrial Engineering";
    assert.ok(headings.includes(congress), locale);
    assert.match(text(paper), pt ? /18 a 21 de outubro de 2021/ : /October 18–21, 2021/);
    const publicationSummary = engineering.slice(0, engineering.indexOf(panel));
    assert.match(text(publicationSummary), pt ? /21 fev. 2022/ : /Feb 21, 2022/);
    assert.deepEqual([...paper.matchAll(/<a\b[^>]*>/g)].map(([tag]) => getAttribute(tag, "href")).filter((href) => href?.includes("even3.com")), [
      "https://static.even3.com/anais/401069.pdf",
      "https://www.even3.com.br/Anais/aconemi/401069",
    ]);
    assert.ok(engineering.includes("https://doi.org/10.29327/aconemi.401069"));
    assert.ok(engineering.includes("2764-4294"));
    assert.ok(engineering.includes(pt ? "8,085" : "8.085"));
    assert.match(engineering, pt ? /aria-pressed="false"[^>]*>Bancada/ : /aria-pressed="false"[^>]*>Test rig/);
  }
});

test("IFMT technical training includes the three project sources, robotics award and workshops", async () => {
  for (const { locale } of LOCALES) {
    const pt = locale === "pt";
    const html = await getHtml(`/${locale}/Timeline`);
    const card = html.match(/<article\b[^>]*aria-labelledby="ifmt-technician-title"[^>]*>([\s\S]*?)<\/article>/)?.[1];
    assert.ok(card, locale);
    assert.match(card, pt ? /2º lugar regional/ : /2nd regionally/);
    assert.match(card, pt ? /duas honras ao mérito/ : /two honorable mentions/);
    assert.match(card, pt ? /monitor da disciplina de Robótica/ : /teaching assistant for the Robotics course/);
    assert.doesNotMatch(card, /Elementos de Máquinas|Machine Elements/i);
    assert.match(card, /JENPEX[\s\S]*2018[\s\S]*2019[\s\S]*LEGO/);
    assert.match(card, /ESP8266[\s\S]+ESP32/);
    const rows = [...card.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)];
    assert.equal(rows.length, 4);
    const projects = [
      ["pill-dispenser", "PillDispenser", "/ifmt/pill-dispenser.webp", pt ? "Novo alarme" : "New alarm"],
      ["qacademic", "Qacademic", "/ifmt/qacademic.webp", pt ? "Notas" : "Grades"],
      ["comportc", "Comportc", "/comportc.png", pt ? "Envio" : "Send"],
    ];
    for (const [index, [id, repo, cover, choice]] of projects.entries()) {
      const row = rows[index][1];
      const [summary, body] = row.split(`id="ifmt-${id}"`);
      assert.ok(body && summary.includes(`aria-controls="ifmt-${id}"`), id);
      assert.ok(body.includes(`href="https://github.com/DeividReinkeSchiitz/${repo}"`), id);
      assert.ok(summary.includes(`src="${cover}"`), id);
      assert.ok(body.includes(`>${choice}</button>`), id);
      assert.equal((body.match(/aria-pressed="true"/g) ?? []).length, 1);
      assert.equal((body.match(/aria-pressed="false"/g) ?? []).length, 1);
    }
    assert.ok(rows[3][1].includes('aria-controls="ifmt-robotics"'));
    assert.ok(card.includes('aria-controls="ifmt-program"'));
  }
});

test("course details include the Java curriculum and inFlux skills in both languages", async () => {
  for (const { locale } of LOCALES) {
    const pt = locale === "pt";
    const html = await getHtml(`/${locale}/Timeline`);
    const santander = html.match(/<article\b[^>]*aria-labelledby="santander-coders-title"[^>]*>([\s\S]*?)<\/article>/)?.[1];
    const influx = html.match(/<article\b[^>]*aria-labelledby="influx-title"[^>]*>([\s\S]*?)<\/article>/)?.[1];
    assert.ok(santander && influx, locale);
    for (const card of [santander, influx]) {
      assert.match(card, /viewBox="0 0 244 184"/);
      assert.match(card, /aria-expanded="false"[^>]+aria-controls="(santander-coders|influx)-content"/);
    }

    const text = (markup: string) => decodeHtml(markup.replace(/<[^>]+>/g, "")).trim();
    const items = (markup: string) => [...markup.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map(([, row]) => text(row));
    assert.match(santander, /Santander Coders[\s\S]*Coding Tank · Ada Tech/);
    assert.match(santander, pt ? /Jul 2024 – Ago 2024/ : /Jul 2024 – Aug 2024/);
    assert.match(text(santander), pt ? /Selecionado para a trilha de back-end/ : /Selected for the back-end track/);
    assert.match(santander, pt ? /POO/ : /OOP/);
    assert.match(santander, /Collections.*Generics.*Stream API/);
    const topics = items(santander.split('id="santander-coders-content"')[1]);
    assert.equal(topics.length, 7);
    assert.match(topics[0], /Spring Framework.*Spring Boot.*Spring MVC/);
    assert.match(topics[1], /JPA.*Hibernate.*JDBC/);
    assert.match(topics[2], /SOLID.*design patterns/i);
    assert.match(topics[3], /JUnit.*Mockito/);
    assert.match(topics[4], /Maven.*Gradle/);
    assert.match(topics[5], /Git/);
    assert.match(topics[6], pt ? /redes e sistemas distribuídos/ : /networking and distributed systems/);

    assert.match(influx, pt ? /Inglês avançado[\s\S]*inFlux Escola de Idiomas/ : /Advanced English[\s\S]*inFlux Language School/);
    assert.match(influx, /2018 – 2021/);
    assert.match(influx, pt ? /nível C1/ : /level C1/);
    assert.doesNotMatch(influx, /INT6|Fleye|Projects\/|<a\b/);
    assert.deepEqual(items(influx), pt
      ? ["Conversação", "Compreensão oral", "Leitura", "Escrita"]
      : ["Speaking", "Listening", "Reading", "Writing"]);
  }
});

test("contact keeps its public destinations and the localized email message", async () => {
  for (const { locale } of LOCALES) {
    const html = await getHtml(`/${locale}/Contact`);
    const heading = html.match(/<h1\b[^>]*>/)?.[0];
    assert.ok(heading, locale);
    const title = getAttribute(heading, "aria-label");
    assert.ok(title, locale);
    assert.equal(decodeHtml(title), locale === "pt" ? "Vamos conversar!" : "Let's have a chat!");
    const hrefs = [...html.matchAll(/<a\b[^>]*>/g)].flatMap(([tag]) => {
      const href = getAttribute(tag, "href");
      return href ? [decodeHtml(href)] : [];
    });
    assert.ok(hrefs.includes("https://www.linkedin.com/in/deividrs/"));
    assert.ok(hrefs.includes("https://www.instagram.com/_deivid.rs_/"));
    assert.ok(hrefs.includes("https://github.com/DeividReinkeSchiitz"));
    const mailto = hrefs.find((href) => href?.startsWith("mailto:"));
    assert.ok(mailto, locale);
    const email = new URL(mailto);
    assert.equal(email.pathname, "deivid@schiitz.com");
    assert.equal(email.searchParams.get("subject"), locale === "pt" ? "Olá, Deivid" : "Hello, Deivid");
    assert.equal(email.searchParams.get("body"), locale === "pt"
      ? "Olá, Deivid! Gostaria de conversar sobre uma oportunidade."
      : "Hello, Deivid! I'd like to discuss an opportunity.");
  }
});

test("both projects pages feature four learning projects and disclose the rest exactly once", async () => {
  const metadata = getProjectMetadata();
  for (const [locale, learningTitles] of Object.entries(PROJECT_TITLES.learning)) {
    const path = `/${locale}/Projects`;
    const html = await getHtml(path);
    const sections = [...html.matchAll(/(<section\b[^>]*>)([\s\S]*?)<\/section>/g)]
      .filter((entry) => ["professional", "learning"].includes(getAttribute(entry[1], "id") ?? ""));
    assert.deepEqual(sections.map((entry) => getAttribute(entry[1], "id")), ["professional", "learning"], path);

    const expectedTitles = {
      professional: PROJECT_TITLES.professional,
      learning: learningTitles,
    };
    for (const [index, classification] of ["professional", "learning"].entries()) {
      const section = sections[index];
      assert.ok(section);
      const cards = [...section[2].matchAll(/<article\b[^>]*>/g)].map((entry) => getAttribute(entry[0], "data-project-id"));
      const ids = metadata.filter((project) => project.classification === classification).map(({ id }) => id);
      if (classification === "learning") {
        const featured = ["pill-dispenser", "qacademic", "comportc", "window-npm-package"];
        const details = section[2].match(/(<details\b[^>]*>)([\s\S]*?)<\/details>/);
        assert.ok(details);
        assert.doesNotMatch(details[1], /\sopen\b/);
        assert.ok(details[2].includes(locale === "pt" ? "Ver outros projetos" : "Show more projects"));
        assert.equal(section[2].split("<details")[0].match(/data-project-id=/g)?.length, featured.length);
        const others = ids.filter((id) => !featured.includes(id));
        assert.equal(details[2].match(/data-project-id=/g)?.length, others.length);
        assert.deepEqual(cards, [...featured, ...others], path);
      } else {
        assert.deepEqual(cards, ids, path);
      }
      const titles = [...section[2].matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g)]
        .map((entry) => entry[1].replace(/<[^>]+>/g, "").trim());
      const preservedTitles = classification === "professional" ? expectedTitles.professional : expectedTitles.learning;
      assert.deepEqual(titles.filter((title) => preservedTitles.includes(title)), preservedTitles, `${path} ${classification}`);
    }
    assert.equal((html.match(/<article\b[^>]*data-project-id=/g) ?? []).length, metadata.length, path);
  }
});

test("removed routes return 404 without a redirect", async () => {
  for (const path of REMOVED_PATHS) {
    await assertNotFound(path);
    await assertNotFound(`${path}?source=old`);
  }
});

test("missing pages and unsupported locales share the generic 404", async () => {
  const paths = [
    "/es/Home", "/en-US/Home", "/pt-BR/Home", "/EN", "/EN/unknown", "/en/home",
    "/en/unknown", "/pt/unknown/path", "/pt/NoSuchPage/", "/unknown", "/unknown/",
    "/pt/Projects/capela/lotes", "/en/Projects/int6/arquitetura", "/pt/Projects/ielb-plus/unknown",
  ];
  for (const path of paths) await assertNotFound(path);

  // On case-insensitive volumes Next can serve the existing prerendered file by either spelling.
  if (!existsSync("build/server/app/EN/Home.html")) await assertNotFound("/EN/Home");
  const home = await getHtml("/en/Home");
  assert.ok(home.includes('<html lang="en">'));
});
