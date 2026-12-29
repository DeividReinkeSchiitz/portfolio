import type { Locale } from "@/services/i18n/types";
import { getLocalizedPath } from "@/services/i18n/utils";
import { getLocalizedProjects } from "../Projects/utils";

const FLEYE_PROJECT_IDS = ["capela", "ielb-plus", "int6"] as const;
const IFMT_PROJECT_IDS = ["pill-dispenser", "qacademic", "comportc"] as const;

export function getTimelineProjects(locale: Locale) {
  const catalog = getLocalizedProjects(locale);

  const fleyeProjects = FLEYE_PROJECT_IDS.map((id) => {
    const project = catalog.find((entry) => entry.id === id);
    if (!project?.icon || !project.caseStudy || !project.cover || !project.coverCrop) {
      throw new Error(`Missing Fleye case study or cover: ${id}`);
    }

    return {
      id,
      name: project.card?.title ?? project.name,
      icon: project.icon,
      card: project.card,
      color: project.color,
      cover: project.cover,
      coverCrop: project.coverCrop,
      href: getLocalizedPath(project.caseStudy, locale),
    };
  });

  const ifmtProjects = IFMT_PROJECT_IDS.map((id) => {
    const project = catalog.find((entry) => entry.id === id);
    const github = project?.links.find((link) => link.kind === "github");
    if (!project || !github) throw new Error(`Missing IFMT project or repository: ${id}`);

    return { id, name: project.name, href: github.url };
  });

  return { fleyeProjects, ifmtProjects };
}

export type TimelineProjects = ReturnType<typeof getTimelineProjects>;
export type FleyeProject = TimelineProjects["fleyeProjects"][number];
export type IfmtProject = TimelineProjects["ifmtProjects"][number];
