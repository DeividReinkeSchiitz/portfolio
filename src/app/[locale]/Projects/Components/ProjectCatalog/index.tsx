"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/app/components/PageHeader";
import { useTranslation } from "@/services/i18n";
import ProjectCard from "../ProjectCard";
import ProjectDetails from "../ProjectDetails";
import { PROJECT_HEADER_ICONS, PROJECT_SECTION_IDS } from "../../constants";
import { getProjectDetailsButtonId, getProjectFromFragment } from "../../utils";
import type { ProjectId } from "../../types";
import type { ProjectCatalogProps } from "./types";

const ProjectCatalog = ({ projects }: ProjectCatalogProps) => {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const [selectedId, setSelectedId] = useState<ProjectId | null>(null);

  // Derived/Memoized
  const selectedProject = projects.find((project) => project.id === selectedId);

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
            <div className={sectionId === "professional"
              ? "grid gap-5 md:grid-cols-3 md:gap-4 lg:gap-6"
              : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}
            >
              {projects.filter((project) => project.classification === sectionId).map((project) => (
                <ProjectCard key={project.id} project={project} onOpenDetails={handleOpenDetails} />
              ))}
            </div>
          </section>
        ))}
      </div>
      {selectedProject && <ProjectDetails key={selectedProject.id} project={selectedProject} onClose={handleCloseDetails} />}
    </main>
  );
};

export default ProjectCatalog;
