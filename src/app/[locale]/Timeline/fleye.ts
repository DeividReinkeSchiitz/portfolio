import type { Locale } from "@/services/i18n/types";
import { getLocalizedPath } from "@/services/i18n/utils";
import { getLocalizedProjects } from "../Projects/utils";

const FLEYE_PROJECT_IDS = ["capela", "ielb-plus", "int6"] as const;

export function getFleyeProjects(locale: Locale) {
  const catalog = getLocalizedProjects(locale);

  return FLEYE_PROJECT_IDS.map((id) => {
    const project = catalog.find((entry) => entry.id === id);
    if (!project?.caseStudy || !project.cover || !project.coverCrop) {
      throw new Error(`Missing Fleye case study or cover: ${id}`);
    }

    return {
      id,
      name: project.card?.title ?? project.name,
      card: project.card,
      color: project.color,
      cover: project.cover,
      coverCrop: project.coverCrop,
      href: getLocalizedPath(project.caseStudy, locale),
    };
  });
}

export type FleyeProject = ReturnType<typeof getFleyeProjects>[number];
