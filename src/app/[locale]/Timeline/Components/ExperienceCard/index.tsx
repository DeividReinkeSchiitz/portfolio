import { useState, type ReactNode } from "react";
import { CalendarDays, ChevronDown, MapPin } from "lucide-react";
import { useTranslation } from "@/services/i18n";
import type { TimelineEvent } from "../../types";

interface ExperienceCardProps {
  id: string;
  event: TimelineEvent;
  technologies?: string[];
  children: ReactNode;
  footer?: ReactNode;
}

export default function ExperienceCard({ id, event, technologies = [], children, footer }: ExperienceCardProps) {
  // Translation
  const { t } = useTranslation();

  // Derived/Memoized
  const education = event.section !== "professional";
  const training = event.section === "training";
  const showTechnologies = technologies.length > 0;
  const titleId = `${id}-title`;

  // Render
  return (
    <article
      id={id}
      aria-labelledby={titleId}
      className="
        portfolio-card scroll-mt-28 overflow-hidden px-4 pt-4 [overflow-wrap:anywhere]
        [background-color:light-dark(#fff9ee,var(--theme-card))] sm:px-6 sm:pt-6 lg:px-8 lg:pt-8
      "
    >
      <header className={`flex flex-col md:flex-row md:justify-between ${
        training ? "gap-2 md:items-start" : "gap-4 md:items-center"
      }`}>
        <div className="pl-12 sm:pl-0">
          <h2
            id={titleId}
            className={`tracking-tight [font-family:var(--font-righteous)] ${
              education ? "text-[clamp(20px,5.8vw,26px)] leading-tight sm:text-3xl lg:text-4xl" : "text-[26px] leading-none sm:text-4xl"
            }`}
          >
            {education ? event.title : event.company}
          </h2>
          <p className={education
            ? "mt-1 text-pretty text-sm font-semibold text-[var(--theme-card-muted)] min-[400px]:text-base"
            : "mt-1 text-[15px] font-bold leading-tight sm:text-xl"}
          >
            {education ? event.company : event.title}
          </p>
        </div>
        <div className={`flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium sm:text-sm md:shrink-0 md:flex-col lg:text-[15px] ${
          training ? "pl-12 sm:pl-0 md:pt-1" : ""
        }`}>
          <span className="inline-flex items-center gap-1.5 font-bold">
            <CalendarDays aria-hidden size={16} />{event.year}
          </span>
          {event.location && (
            <span className="inline-flex items-center gap-1.5 text-[var(--theme-card-muted)]">
              <MapPin aria-hidden size={16} />{event.location}
            </span>
          )}
        </div>
      </header>
      {children}

      {(showTechnologies || footer) && (
        <footer
          className="
            -mx-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[color-mix(in_srgb,currentColor_20%,transparent)]
            bg-[color-mix(in_srgb,var(--theme-card-ink)_5%,transparent)] px-4 py-3
            text-[13px] font-semibold text-[var(--theme-card-muted)] sm:-mx-6 sm:px-6 sm:text-sm lg:-mx-8 lg:px-8
          "
        >
          {showTechnologies && (
            <ul aria-label={t("timeline.labels.technologies")} className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {technologies.map((technology) => (
                <li
                  key={technology}
                  className="flex items-center gap-2.5 after:size-[3px] after:rounded-full after:bg-current after:opacity-75 last:after:hidden"
                >
                  {technology}
                </li>
              ))}
            </ul>
          )}
          {footer}
        </footer>
      )}
    </article>
  );
}

interface ExperienceDetailsProps {
  id: string;
  label: string;
  children: ReactNode;
}

export function ExperienceDetails({ id, label, children }: ExperienceDetailsProps) {
  // State Hooks
  const [expanded, setExpanded] = useState(false);

  // Render
  return (
    <>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        className="group inline-flex min-h-11 scroll-mt-28 items-center gap-1.5 font-bold underline-offset-4 hover:underline aria-expanded:underline"
        onClick={() => setExpanded((open) => !open)}
      >
        {label}
        <ChevronDown size={17} aria-hidden className="group-aria-expanded:rotate-180" />
      </button>
      <div
        id={id}
        hidden={!expanded}
        className="my-2 basis-full border-l-[3px] border-[var(--theme-accent)] pl-4 text-sm font-normal leading-relaxed sm:pl-5 sm:text-[15px]"
      >
        {children}
      </div>
    </>
  );
}
