import type { IconConfig } from "@/app/components/PageHeader/types";
import type { ProjectClassification, ProjectId, ProjectImageCrop, ProjectMetadata } from "./types";

export const PROJECT_HEADER_ICONS = [
  {
    src: "/phone.svg",
    className: "absolute -top-11 left-4 h-9 w-9 md:-left-10 md:-top-5 md:h-14 md:w-14",
  },
  {
    src: "/website.svg",
    className: "absolute -top-11 right-4 h-9 w-9 md:-right-10 md:top-0 md:h-14 md:w-14",
  },
] satisfies readonly IconConfig[];

const CAPELA_STORE_PHONE_CROP = {
  sourceWidth: 600,
  sourceHeight: 1300,
  left: 49,
  top: 411,
  width: 502,
  height: 889,
  topRadius: 100,
} satisfies ProjectImageCrop;

export const PROJECTS: readonly ProjectMetadata[] = [
  {
    id: "capela",
    caseStudy: "Projects/capela",
    classification: "professional",
    cover: "/projects/capela-life-plan.webp",
    coverCrop: CAPELA_STORE_PHONE_CROP,
    icon: "/projects/capela-icon.webp",
    color: "#FF624D",
    images: [
      "/projects/capela.webp",
      "/projects/capela-liturgy.webp",
      "/projects/capela-prayers.webp",
      "/projects/capela-novenas.webp",
      "/projects/capela-life-plan.webp",
      "/projects/capela-bible.webp",
      "/projects/capela-confession.webp",
      "/projects/capela-notes.webp",
    ],
    imageCrops: {
      "/projects/capela.webp": {
        ...CAPELA_STORE_PHONE_CROP,
        left: 66,
        top: 416,
        width: 482,
        height: 884,
        topRadius: 94,
      },
      "/projects/capela-bible.webp": { ...CAPELA_STORE_PHONE_CROP, left: 56 },
      "/projects/capela-life-plan.webp": CAPELA_STORE_PHONE_CROP,
      "/projects/capela-notes.webp": CAPELA_STORE_PHONE_CROP,
    },
    technologies: [{ name: "React Native" }, { name: "AWS Lambda" }],
    links: [
      { kind: "product", url: "https://bibliotecacatolica.com.br/lp-capela/" },
      { kind: "appStore", url: "https://apps.apple.com/br/app/capela/id6741879870" },
      { kind: "admin", url: "https://admin.capelaapp.com.br", isRestricted: true },
    ],
  },
  {
    id: "ielb-plus",
    caseStudy: "Projects/ielb-plus",
    classification: "professional",
    cover: "/projects/ielb-plus-library.webp",
    coverCrop: { sourceWidth: 1280, sourceHeight: 711, left: 139, top: 73, width: 275 },
    icon: "/projects/ielb-plus-icon.webp",
    color: "#3134BE",
    images: [
      "/projects/ielb-plus-home.webp",
      "/projects/ielb-plus-library.webp",
      "/projects/ielb-plus-audio-player.webp",
      "/projects/ielb-plus-reader.webp",
      "/projects/ielb-plus.webp",
    ],
    technologies: [{ name: "MongoDB" }, { name: "AWS Lambda" }, { name: "Chromium" }],
    links: [
      { kind: "appStore", url: "https://apps.apple.com/br/app/ielb/id6745822842" },
      { kind: "product", url: "https://fleye.com.br/our-stories/ielb" },
      { kind: "admin", url: "https://admin.ielb.org.br", isRestricted: true },
    ],
  },
  {
    id: "int6",
    caseStudy: "Projects/int6",
    classification: "professional",
    cover: "/projects/int6.webp",
    coverCrop: { sourceWidth: 600, sourceHeight: 1299, left: 66, top: 394, width: 468 },
    icon: "/projects/int6-icon.webp",
    color: "#3569B2",
    images: ["/projects/int6.webp"],
    technologies: [{ name: "Node.js" }, { name: "AsyncLocalStorage" }],
    links: [
      {
        kind: "appStore",
        url: "https://apps.apple.com/br/app/int6-provisionamento/id6751339411",
      },
      { kind: "product", url: "https://int6tech.com.br/en/" },
    ],
  },
];

export const OTHER_PROJECT_IDS: Record<number, ProjectId> = {
  1: "structured-c-code",
  2: "comportc",
  3: "firebase-functions-template",
  4: "postgres-nodejs-template",
  5: "window-npm-package",
};

export const PROJECT_SECTION_IDS: ProjectClassification[] = ["professional", "learning"];

export const FEATURED_LEARNING_IDS = ["pill-dispenser", "qacademic", "comportc", "window-npm-package"];
