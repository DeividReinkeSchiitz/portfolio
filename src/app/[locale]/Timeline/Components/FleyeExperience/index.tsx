import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { useTranslation } from "@/services/i18n";
import { FLEYE_CORE_TECHNOLOGIES } from "../../constants";
import type { FleyeProject } from "../../fleye";
import type { TimelineEvent } from "../../types";
import ProjectContribution from "./ProjectContribution";

interface FleyeExperienceProps {
  event: TimelineEvent;
  projects: FleyeProject[];
  onOpenDetails: (event: TimelineEvent) => void;
}

export default function FleyeExperience({ event, projects, onOpenDetails }: FleyeExperienceProps) {
  // Translation
  const { t } = useTranslation();

  // Render
  return (
    <article
      aria-labelledby="fleye-title"
      className="
        portfolio-card overflow-hidden px-4 pt-4 [overflow-wrap:anywhere]
        [background-color:light-dark(#fff9ee,var(--theme-card))] sm:px-6 sm:pt-6 lg:px-8 lg:pt-8
      "
    >
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="pl-12 sm:pl-0">
          <h2 id="fleye-title" className="text-[26px] leading-none tracking-tight [font-family:var(--font-righteous)] sm:text-4xl">
            {event.company}
          </h2>
          <p className="mt-1 text-[15px] font-bold leading-tight sm:text-xl">{event.title}</p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium sm:flex-col sm:text-sm lg:text-[15px]">
          <span className="inline-flex items-center gap-1.5 font-bold">
            <CalendarDays aria-hidden size={16} />{event.year}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--theme-card-muted)]">
            <MapPin aria-hidden size={16} />{event.location}
          </span>
        </div>
      </header>
      <p className="mb-4 mt-3 text-pretty text-sm leading-relaxed text-[var(--theme-card-muted)] sm:mb-6 sm:mt-5 sm:text-base">
        {t("timeline.fleye.summary")}
      </p>

      {projects.map((project) => <ProjectContribution key={project.id} project={project} />)}

      <footer
        className="
          -mx-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[color-mix(in_srgb,currentColor_20%,transparent)]
          bg-[color-mix(in_srgb,var(--theme-card-ink)_5%,transparent)] px-4 py-3
          text-[13px] font-semibold text-[var(--theme-card-muted)] sm:-mx-6 sm:px-6 sm:text-sm lg:-mx-8 lg:px-8
        "
      >
        <ul aria-label={t("timeline.fleye.technologies")} className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          {FLEYE_CORE_TECHNOLOGIES.map((technology) => (
            <li
              key={technology}
              className="flex items-center gap-2.5 after:size-[3px] after:rounded-full after:bg-current after:opacity-75 last:after:hidden"
            >
              {technology}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => onOpenDetails(event)}
          aria-haspopup="dialog"
          className="inline-flex min-h-11 scroll-mt-28 items-center gap-1.5 font-bold underline-offset-4 hover:underline sm:min-h-9"
        >
          {t("timeline.fleye.roleDetails")}
          <ArrowUpRight size={16} aria-hidden />
        </button>
      </footer>
    </article>
  );
}
