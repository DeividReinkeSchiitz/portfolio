import { useState, type ReactNode } from "react";
import { ArrowUpRight, CalendarDays, ChevronDown, MapPin } from "lucide-react";
import { Trans } from "react-i18next";
import { useTranslation } from "@/services/i18n";
import type { TimelineEvent } from "../../types";

export interface ExperienceProps {
  event: TimelineEvent;
  onOpenDetails: (event: TimelineEvent) => void;
}

interface WorkExperienceProps extends ExperienceProps {
  employer: "fleye" | "brbyte" | "azon";
  technologies: string[];
  children: ReactNode;
  roleSummary?: { title: string; linkLabel: string };
}

export default function WorkExperience({
  employer,
  event,
  technologies,
  children,
  roleSummary,
  onOpenDetails,
}: WorkExperienceProps) {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const [expanded, setExpanded] = useState(false);

  // Derived/Memoized
  const titleId = `${employer}-title`;
  const roleId = `${employer}-role`;

  // Render
  return (
    <article
      id={employer}
      aria-labelledby={titleId}
      className="
        portfolio-card scroll-mt-28 overflow-hidden px-4 pt-4 [overflow-wrap:anywhere]
        [background-color:light-dark(#fff9ee,var(--theme-card))] sm:px-6 sm:pt-6 lg:px-8 lg:pt-8
      "
    >
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="pl-12 sm:pl-0">
          <h2 id={titleId} className="text-[26px] leading-none tracking-tight [font-family:var(--font-righteous)] sm:text-4xl">
            {event.company}
          </h2>
          <p className="mt-1 text-[15px] font-bold leading-tight sm:text-xl">{event.title}</p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium sm:text-sm md:shrink-0 md:flex-col lg:text-[15px]">
          <span className="inline-flex items-center gap-1.5 font-bold">
            <CalendarDays aria-hidden size={16} />{event.year}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--theme-card-muted)]">
            <MapPin aria-hidden size={16} />{event.location}
          </span>
        </div>
      </header>
      <p className="mb-4 mt-3 text-pretty text-sm leading-relaxed text-[var(--theme-card-muted)] sm:mb-6 sm:mt-5 sm:text-base [&_strong]:text-[var(--theme-card-ink)]">
        <Trans i18nKey={`timeline.${employer}.summary`} />
      </p>

      {children}

      <footer
        className="
          -mx-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[color-mix(in_srgb,currentColor_20%,transparent)]
          bg-[color-mix(in_srgb,var(--theme-card-ink)_5%,transparent)] px-4 py-3
          text-[13px] font-semibold text-[var(--theme-card-muted)] sm:-mx-6 sm:px-6 sm:text-sm lg:-mx-8 lg:px-8
        "
      >
        <ul aria-label={t("timeline.labels.technologies")} className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          {technologies.map((technology) => (
            <li
              key={technology}
              className="flex items-center gap-2.5 whitespace-nowrap after:size-[3px] after:rounded-full after:bg-current after:opacity-75 last:after:hidden"
            >
              {technology}
            </li>
          ))}
        </ul>
        {roleSummary ? (
          <>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={roleId}
              className="group inline-flex min-h-11 scroll-mt-28 items-center gap-1.5 font-bold underline-offset-4 hover:underline aria-expanded:underline"
              onClick={() => setExpanded((open) => !open)}
            >
              {t("timeline.labels.roleDetails")}
              <ChevronDown size={17} aria-hidden className="group-aria-expanded:rotate-180" />
            </button>
            <div
              id={roleId}
              hidden={!expanded}
              className="my-2 basis-full border-l-[3px] border-[var(--theme-accent)] pl-4 text-sm font-normal leading-relaxed sm:pl-5 sm:text-[15px]"
            >
              <h3 className="mb-1 text-base font-bold text-[var(--theme-card-ink)]">{roleSummary.title}</h3>
              <p>{event.details?.fullDescription}</p>
              <RoleDetailsButton label={roleSummary.linkLabel} onClick={() => onOpenDetails(event)} />
            </div>
          </>
        ) : (
          <RoleDetailsButton label={t("timeline.labels.roleDetails")} onClick={() => onOpenDetails(event)} />
        )}
      </footer>
    </article>
  );
}

function RoleDetailsButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      className="inline-flex min-h-11 scroll-mt-28 items-center gap-1.5 text-left font-bold underline-offset-4 hover:underline sm:min-h-9"
    >
      {label}
      <ArrowUpRight size={16} aria-hidden className="shrink-0" />
    </button>
  );
}
