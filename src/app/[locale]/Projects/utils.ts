import { OTHER_PROJECT_IDS, PROJECT_SECTION_IDS, PROJECTS } from "./constants";
import {
  LEARNING_MOBILE_PROJECTS,
  LEARNING_OTHER_PROJECTS,
  LEARNING_WEBSITE_PROJECTS,
} from "./learning/constants";
import english from "./locales/en.json";
import portuguese from "./locales/pt.json";
import type {
  ProjectLink,
  ProjectCatalogSource,
  ProjectLocale,
  ProjectMetadata,
  ShowcaseProject,
} from "./types";

export const getPublicAssetPath = (path: string): string => {
  if (path.startsWith("/")) return path;
  return `/${path}`;
};

export const getProjectPlainText = (text: string): string =>
  text.replace(/<\/?span>/g, "");

export const getProjectDetailsButtonId = (id: string): string => `project-details-${id}`;

export const getProjectFromFragment = (projects: readonly ShowcaseProject[], fragment: string) =>
  projects.find((project) => project.classification === "professional" && fragment === `#${project.id}`);

const getLearningLinks = (github?: string, live?: string): ProjectLink[] => {
  const links: ProjectLink[] = [];
  if (live) links.push({ kind: "live", url: live });
  if (github) links.push({ kind: "github", url: github });
  return links;
};

export const getProjectMetadata = (): ProjectMetadata[] => [
  ...PROJECTS,
  ...LEARNING_WEBSITE_PROJECTS.map((project): ProjectMetadata => ({
    id: project.id,
    classification: "learning",
    images: [getPublicAssetPath(project.image)],
    icon: getPublicAssetPath(project.icon),
    color: project.color,
    technologies: project.stacks.map((stack) => ({
      name: stack.name,
      icon: getPublicAssetPath(stack.icon),
      color: stack.color,
    })),
    links: getLearningLinks(project.github, project.live),
  })),
  ...LEARNING_MOBILE_PROJECTS.map((project): ProjectMetadata => ({
    id: project.id,
    classification: "learning",
    cover: project.cover && getPublicAssetPath(project.cover),
    images: project.images.map(getPublicAssetPath),
    icon: getPublicAssetPath(project.icon),
    color: project.color,
    technologies: project.stacks.map((stack) => ({
      name: stack.name,
      icon: getPublicAssetPath(stack.icon),
      color: stack.color,
    })),
    links: getLearningLinks(project.github, project.live),
  })),
  ...LEARNING_OTHER_PROJECTS.map((project): ProjectMetadata => ({
    id: OTHER_PROJECT_IDS[project.id],
    classification: "learning",
    images: [getPublicAssetPath(project.image)],
    icon: getPublicAssetPath(project.icon),
    color: project.color,
    technologies: project.stacks.map((name) => ({ name })),
    links: getLearningLinks(project.github, project.live),
  })),
];

export const getLocalizedProjects = (
  locale: ProjectLocale,
  source: ProjectCatalogSource = {
    metadata: getProjectMetadata(),
    copy: { pt: portuguese.entries, en: english.entries },
  },
): ShowcaseProject[] => {
  const resources = locale === "en" ? english : portuguese;
  const technologyLabels: Record<string, string> = resources.technologyLabels;
  const seen = new Set<string>();

  return source.metadata.map((metadata) => {
    const { id } = metadata;
    if (PROJECT_SECTION_IDS.some((section) => section === id)) throw new Error(`Reserved project ID: ${id}`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error(`Invalid project ID: ${id}`);
    if (seen.has(id)) throw new Error(`Duplicate project ID: ${id}`);
    seen.add(id);

    const en = source.copy.en[id];
    const pt = source.copy.pt[id];
    if (!en?.name.trim() || !en.description.trim()) throw new Error(`Missing en project copy: ${id}`);
    if (!pt?.name.trim() || !pt.description.trim()) throw new Error(`Missing pt project copy: ${id}`);
    const copy = locale === "en" ? en : pt;

    return {
      ...metadata,
      ...copy,
      technologies: metadata.technologies.map((technology, index) => ({
        ...technology,
        name: technologyLabels[technology.name] ?? technology.name,
        description: copy.stackDescriptions[index],
      })),
    };
  });
};
