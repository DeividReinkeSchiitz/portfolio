"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import PageHeader from "@/app/components/PageHeader";
import { useTranslation } from "@/services/i18n";
import ProjectCard from "../ProjectCard";
import ProjectDetails from "../ProjectDetails";
import { FEATURED_LEARNING_IDS, PROJECT_HEADER_ICONS, PROJECT_SECTION_IDS } from "../../constants";
import { getProjectDetailsButtonId, getProjectFromFragment } from "../../utils";
import type { ProjectId, ShowcaseProject } from "../../types";
import type { ProjectCatalogProps } from "./types";

const learningGrid = "grid gap-6 sm:grid-cols-2 min-[1120px]:grid-cols-4";

const ProjectCatalog = ({ projects }: ProjectCatalogProps) => {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const [selectedId, setSelectedId] = useState<ProjectId | null>(null);

  // Derived/Memoized
  const selectedProject = projects.find((project) => project.id === selectedId);
  const professional = projects.filter((project) => project.classification === "professional");
  const learning = projects.filter((project) => project.classification === "learning");
  const featured = FEATURED_LEARNING_IDS.flatMap((id) => learning.filter((project) => project.id === id));
  const others = learning.filter((project) => !FEATURED_LEARNING_IDS.includes(project.id));

  // Callbacks
  const handleOpenDetails = (id: ProjectId) => setSelectedId(id);
  const handleCloseDetails = () => {
    if (!selectedId) return;
    const { hash, pathname, search } = window.location;
    if (hash === `#${selectedId}`) {
      window.history.replaceState(null, "", `${pathname}${search}`);
    }
    setSelectedId(null);
    document.getElementById(getProjectDetailsButtonId(selectedId))?.focus();
  };

  // Effects
  useEffect(() => {
    const catalogPath = window.location.pathname;
    const syncFromLocation = () => {
      // A case-study navigation can update history before the catalog unmounts.
      if (window.location.pathname !== catalogPath) return;
      const project = getProjectFromFragment(projects, window.location.hash);
      setSelectedId(project?.id ?? null);
    };
    const navigation = "navigation" in window && window.navigation instanceof EventTarget
      ? window.navigation
      : undefined;

    // The server cannot read fragments, and some client-side navigations use the History API.
    const initialSync = requestAnimationFrame(syncFromLocation);
    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener("popstate", syncFromLocation);
    navigation?.addEventListener("currententrychange", syncFromLocation);
    return () => {
      cancelAnimationFrame(initialSync);
      window.removeEventListener("hashchange", syncFromLocation);
      window.removeEventListener("popstate", syncFromLocation);
      navigation?.removeEventListener("currententrychange", syncFromLocation);
    };
  }, [projects]);

  // Render
  const renderProject = (project: ShowcaseProject) => (
    <ProjectCard key={project.id} project={project} onOpenDetails={handleOpenDetails} />
  );

  return (
    <main className="relative min-h-screen pb-16 text-[var(--theme-ink)]">
      <PageHeader
        title={t("projects.title")}
        description={t("projects.description")}
        icons={PROJECT_HEADER_ICONS}
      />
      <div className="mx-auto max-w-6xl space-y-16 px-4 pt-14 sm:px-8 sm:pt-0">
        {PROJECT_SECTION_IDS.map((sectionId) => (
          <section
            key={sectionId}
            id={sectionId}
            aria-labelledby={`${sectionId}-title`}
            className={sectionId === "professional" ? "scroll-mt-24 space-y-8 sm:scroll-mt-28" : "scroll-mt-32 space-y-8"}
          >
            <header className={sectionId === "professional" ? "max-w-3xl space-y-2" : "max-w-3xl space-y-4"}>
              <h2 id={`${sectionId}-title`} className="text-3xl font-bold leading-9">
                {t(`projects.sections.${sectionId}.title`)}
              </h2>
              <p className="text-base leading-6 text-[var(--theme-muted)]">
                {t(`projects.sections.${sectionId}.description`)}
              </p>
            </header>
            {sectionId === "professional" ? (
              <div className="grid gap-5 md:grid-cols-3 md:gap-4 lg:gap-6">{professional.map(renderProject)}</div>
            ) : (
              <>
                <div className={learningGrid}>{featured.map(renderProject)}</div>
                {others.length > 0 && (
                  <details className="group">
                    <summary className="portfolio-pressable mx-auto flex w-fit cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                      <span className="portfolio-pressable-face portfolio-secondary-face flex min-h-12 items-center gap-2 px-5 py-3 font-semibold">
                        <span className="group-open:hidden">{t("projects.sections.learning.showMore")}</span>
                        <span className="hidden group-open:inline">{t("projects.sections.learning.showLess")}</span>
                        <span className="tabular-nums">({others.length})</span>
                        <ChevronDown size={18} className="group-open:rotate-180" aria-hidden />
                      </span>
                    </summary>
                    <div className={`mt-8 ${learningGrid}`}>{others.map(renderProject)}</div>
                  </details>
                )}
              </>
            )}
          </section>
        ))}
      </div>
      {selectedProject && <ProjectDetails key={selectedProject.id} project={selectedProject} onClose={handleCloseDetails} />}
    </main>
  );
};

export default ProjectCatalog;
