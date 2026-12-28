"use client";

import { ExternalLink, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import ImageWithSkeleton from "@/app/components/ImageWithSkeleton";
import { getTechnologyTagStyle } from "@/app/technology-colors";
import { useTranslation } from "@/services/i18n";
import { getLocalizedPath, normalizeLocale } from "@/services/i18n/utils";
import { getProjectPlainText } from "../../utils";
import ProjectImage from "../ProjectImage";
import { PROJECT_DIALOG_DESCRIPTION_ID, PROJECT_DIALOG_TITLE_ID } from "./constants";
import type { ProjectDetailsProps } from "./types";

const ProjectDetails = ({ project, onClose }: ProjectDetailsProps) => {
  // Translation
  const { t, i18n } = useTranslation();

  // State Hooks
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Derived/Memoized
  const locale = normalizeLocale(i18n.resolvedLanguage) ?? "pt";
  const highlightLabel = project.classification === "professional"
    ? t("projects.labels.contribution")
    : t("projects.labels.highlights");
  const detailSections = [
    { id: "highlights", title: highlightLabel, items: project.highlights },
    { id: "features", title: t("projects.labels.features"), items: project.features },
    { id: "challenges", title: t("projects.labels.challenges"), items: project.challenges },
    { id: "learnings", title: t("projects.labels.learnings"), items: project.learnings },
  ];

  // Callbacks
  const handleClose = () => dialogRef.current?.close();
  const handleDialogClose = () => {
    if (!dialogRef.current?.open) onClose();
  };

  // Effects
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [project.id]);

  // Render
  return (
    <dialog
      ref={dialogRef}
      onClose={handleDialogClose}
      aria-labelledby={PROJECT_DIALOG_TITLE_ID}
      aria-describedby={PROJECT_DIALOG_DESCRIPTION_ID}
      className="portfolio-card fixed inset-0 m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-4xl overflow-y-auto overscroll-contain p-0 [overflow-wrap:anywhere] backdrop:bg-black/70"
    >
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--theme-card-muted)] bg-[var(--theme-card)] px-4 py-4 sm:px-6">
        <span className="text-sm leading-5 text-[var(--theme-card-muted)]">{t("projects.labels.escape")}</span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={handleClose}
          className="portfolio-control inline-flex min-h-12 items-center gap-2 px-4 py-3 text-sm font-semibold"
        >
          {t("projects.labels.close")}
          <X aria-hidden="true" size={16} className="shrink-0" />
        </button>
      </div>
      <div className="space-y-8 p-4 sm:p-8">
        <header className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-[var(--theme-card-label)]">
            {t(`projects.classification.${project.classification}`)}
          </p>
          <h2 id={PROJECT_DIALOG_TITLE_ID} className="text-3xl font-bold leading-9 sm:text-4xl sm:leading-[44px]">
            {project.name}
          </h2>
          {project.role && (
            <p className="text-sm leading-5 text-[var(--theme-card-muted)]">
              {t("projects.labels.role")}: {project.role}
            </p>
          )}
          <p id={PROJECT_DIALOG_DESCRIPTION_ID} className="text-base leading-6 text-[var(--theme-card-muted)]">
            {getProjectPlainText(project.description)}
          </p>
          {project.caseStudy && (
            <Link
              href={getLocalizedPath(project.caseStudy, locale)}
              className="portfolio-pressable portfolio-primary inline-flex"
            >
              <span className="portfolio-pressable-face portfolio-primary-face flex min-h-12 items-center px-4 py-3 text-sm font-bold">
                {t("projects.labels.caseStudy")}
              </span>
            </Link>
          )}
        </header>

        {project.links.length > 0 && <section aria-label={t("projects.labels.links")} className="flex flex-wrap gap-4">
          {project.links.map((link) => (
            <a
              key={`${link.kind}-${link.url}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-control flex min-h-12 flex-col justify-center gap-1 px-4 py-3 text-sm font-semibold"
            >
              <span className="inline-flex items-center gap-2">
                {t(`projects.actions.${link.kind}`)}
                <ExternalLink aria-hidden="true" size={16} className="shrink-0 text-[var(--theme-detail)]" />
              </span>
              {link.isRestricted && (
                <span className="text-xs font-normal leading-4 text-[var(--theme-card-muted)]">{t("projects.labels.restricted")}</span>
              )}
            </a>
          ))}
        </section>}

        {project.context && (
          <section className="space-y-4">
            <h3 className="text-xl font-semibold leading-6">{t("projects.labels.context")}</h3>
            <p className="text-base leading-6 text-[var(--theme-card-muted)]">{project.context}</p>
          </section>
        )}
        {project.fullDescription && (
          <section className="space-y-4">
            <h3 className="text-xl font-semibold leading-6">{t("projects.labels.description")}</h3>
            <p className="text-base leading-6 text-[var(--theme-card-muted)]">{project.fullDescription}</p>
          </section>
        )}
        {detailSections.map((section) => section.items.length > 0 && (
          <section key={section.id} className="space-y-4">
            <h3 className="text-xl font-semibold leading-6">{section.title}</h3>
            <ul className="list-disc space-y-2 pl-6 text-base leading-6 text-[var(--theme-card-muted)]">
              {section.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ))}

        {project.technologies.length > 0 && (
          <section className="space-y-4">
            <h3 className="text-xl font-semibold leading-6">{t("projects.labels.technologies")}</h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {project.technologies.map((technology) => (
                <li
                  key={technology.name}
                  className="technology-tag flex items-center gap-4 rounded-xl p-4"
                  style={getTechnologyTagStyle(technology.name, technology.color)}
                >
                  {technology.icon && (
                    <div className="relative h-8 w-8 shrink-0">
                      <ImageWithSkeleton src={technology.icon} alt="" fill sizes="32px" className="object-contain" />
                    </div>
                  )}
                  <div className="space-y-1">
                    <p className="text-sm font-semibold leading-5">{technology.name}</p>
                    {technology.description && (
                      <p className="text-sm leading-5 text-[var(--theme-card-muted)]">{technology.description}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
        {project.images.length > 0 && (
          <section className="space-y-4">
            <h3 className="text-xl font-semibold leading-6">{t("projects.labels.screenshots")}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {project.images.map((image) => (
                <div key={image} className="relative h-80 overflow-hidden rounded-xl bg-[var(--theme-inset)]">
                  <ProjectImage
                    src={image}
                    alt={project.imageDescriptions?.[image] ?? t("projects.labels.imageAlt", { name: project.name })}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    crop={project.imageCrops?.[image]}
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </dialog>
  );
};

export default ProjectDetails;
