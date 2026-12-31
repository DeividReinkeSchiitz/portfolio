"use client";

import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import ImageWithSkeleton from "@/app/components/ImageWithSkeleton";
import { getTechnologyTagStyle } from "@/app/technology-colors";
import { useTranslation } from "@/services/i18n";
import { getLocalizedPath, normalizeLocale } from "@/services/i18n/utils";
import { getProjectDetailsButtonId, getProjectPlainText } from "../../utils";
import ProjectImage from "../ProjectImage";
import CaseStudyCard from "./CaseStudyCard";
import type { ProjectCardProps } from "./types";

const ProjectCard = ({ project, onOpenDetails }: ProjectCardProps) => {
  // Translation
  const { t, i18n } = useTranslation();

  // Derived/Memoized
  const previewImage = project.cover ?? project.images[0];
  const locale = normalizeLocale(i18n.resolvedLanguage) ?? "pt";
  const summary = project.tagline || getProjectPlainText(project.description);
  const previewStyle = project.color ? { "--project-color": project.color } as CSSProperties : undefined;

  // Callbacks
  const handleOpenDetails = () => onOpenDetails(project.id);

  // Render
  const content = project.caseStudy
    ? (
      <CaseStudyCard
        project={project}
        href={getLocalizedPath(project.caseStudy, locale)}
        onOpenDetails={handleOpenDetails}
      />
    )
    : (
      <>
        {previewImage && (
          <div
            className="project-card-preview relative aspect-[4/3] max-h-64 w-full overflow-hidden rounded-t-xl border-b border-[var(--theme-border)]"
            style={previewStyle}
          >
            <ProjectImage
              src={previewImage}
              alt={project.imageDescriptions?.[previewImage] ?? t("projects.labels.imageAlt", { name: project.name })}
              sizes="(min-width: 1120px) 254px, (min-width: 640px) 50vw, 100vw"
              crop={project.imageCrops?.[previewImage]}
            />
          </div>
        )}
        <div className="flex flex-1 flex-col gap-3 p-[clamp(16px,6cqw,24px)]">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--theme-card-label)]">
            {t(`projects.classification.${project.classification}`)}
          </p>
          <div className="space-y-2">
            <div className="flex min-h-12 items-center gap-3">
              {project.icon && (
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-[var(--theme-inset)] ring-1 ring-black/10">
                  <ImageWithSkeleton src={project.icon} alt="" fill sizes="44px" className="object-contain p-0.5" />
                </div>
              )}
              <h3 className="min-w-0 break-words text-[clamp(1.25rem,8cqw,1.5rem)] font-bold leading-tight tracking-tight">
                {project.name}
              </h3>
            </div>
            <p className="break-words text-base leading-6 text-[var(--theme-card-muted)]">{summary}</p>
          </div>
          {project.role && (
            <p className="text-sm leading-5 text-[var(--theme-card-muted)]">{project.role}</p>
          )}
          <div className="mt-auto grid gap-4 pt-1">
            {project.technologies.length > 0 && (
              <ul aria-label={t("projects.labels.technologies")} className="flex flex-wrap gap-2">
                {project.technologies.slice(0, 3).map((technology) => (
                  <li
                    key={technology.name}
                    className="technology-tag rounded-lg px-2 py-1 text-xs leading-4 text-[var(--theme-card-muted)]"
                    style={getTechnologyTagStyle(technology.name, technology.color)}
                  >
                    {technology.name}
                  </li>
                ))}
              </ul>
            )}

            <button
              id={getProjectDetailsButtonId(project.id)}
              type="button"
              onClick={handleOpenDetails}
              aria-label={t("projects.labels.detailsFor", { name: project.name })}
              aria-haspopup="dialog"
              className="portfolio-control flex min-h-12 scroll-mt-32 items-center justify-between gap-4 px-4 py-3 text-left text-sm font-semibold after:absolute after:inset-0"
            >
              {t("projects.labels.details")}
              <ArrowUpRight aria-hidden="true" size={16} className="shrink-0 text-[var(--theme-detail)]" />
            </button>
          </div>
        </div>
      </>
    );

  return (
    <article data-project-id={project.id} className="portfolio-pressable flex min-w-0">
      <div
        className={`portfolio-card portfolio-pressable-face relative flex min-w-0 flex-1 flex-col [container-type:inline-size] ${
          project.caseStudy ? "overflow-hidden min-[512px]:max-md:flex-row" : ""
        }`}
      >
        {content}
      </div>
    </article>
  );
};

export default ProjectCard;
