import type { ReactNode } from "react";
import { CalendarDays, ChevronDown, MapPin } from "lucide-react";
import { useTranslation } from "@/services/i18n";
import type { TimelineEvent } from "../../types";
import { markers } from "../TimelineContent/markers";
import { useTimeline } from "../TimelineContent/selection";

interface ExperienceCardProps {
  event: TimelineEvent;
  technologies?: string[];
  summary: ReactNode;
  highlights?: ReactNode;
  count?: number;
  children: ReactNode;
  footer?: ReactNode;
}

export default function ExperienceCard({
  event, technologies = [], summary, highlights, count, children, footer,
}: ExperienceCardProps) {
  const { t } = useTranslation();
  const { selection, toggleCard } = useTimeline();
  const { anchor, year, location } = event;
  const { icon: Icon, tint } = markers[anchor];
  const expanded = selection.anchor === anchor && selection.expanded;
  const title = event.section === "professional" ? event.company : t(`timeline.page.entries.${anchor}.name`);
  const subtitle = anchor === "santander-coders" ? event.company : event.title;

  return (
    <article
      id={anchor}
      aria-labelledby={`${anchor}-title`}
      className={`
        portfolio-card scroll-mt-28 px-[clamp(13px,4.5vw,21px)] pt-[17px] [overflow-wrap:anywhere]
        [background-color:light-dark(#fff9ee,var(--theme-card))] [--rule:color-mix(in_srgb,currentColor_19%,transparent)]
        sm:px-[clamp(18px,2.8vw,28px)] sm:pt-[21px] ${tint}
      `}
    >
      <header className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-[11px] md:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-3.5">
        <span className="
          grid size-10 -rotate-6 place-items-center rounded-full border-2 border-[var(--theme-border)]
          bg-[var(--marker)] shadow-[2px_2px_0_var(--theme-shadow)] lg:size-[46px]
        ">
          <Icon className="size-5 lg:size-[23px]" aria-hidden />
        </span>
        <div>
          <h2 id={`${anchor}-title`} className="text-[26px] leading-[1.08] tracking-tight [font-family:var(--font-righteous)] md:text-[30px]">
            {title}
          </h2>
          <p className="mt-1 text-pretty text-[13px] font-bold leading-tight sm:text-sm lg:text-[15px]">{subtitle}</p>
        </div>
        <div className="col-span-full flex flex-wrap gap-x-3.5 gap-y-1 text-xs font-semibold md:col-span-1 md:grid">
          <span className="inline-flex items-center gap-1.5 font-extrabold">
            <CalendarDays aria-hidden size={14} />{year}
          </span>
          {location && (
            <span className="inline-flex items-center gap-1.5 text-[var(--theme-card-muted)]">
              <MapPin aria-hidden size={14} />{location}
            </span>
          )}
        </div>
      </header>
      <p className="
        mb-3.5 mt-3 text-pretty text-sm font-medium leading-relaxed text-[var(--theme-card-muted)]
        md:mt-4 md:text-[15px] [&_strong]:font-extrabold [&_strong]:text-[var(--theme-card-ink)]
        [&_strong]:shadow-[inset_0_-0.33em_0_color-mix(in_srgb,var(--marker)_60%,transparent)]
      ">
        {summary}
      </p>
      {highlights}
      {technologies.length > 0 && (
        <ul aria-label={t("timeline.labels.technologies")} className="mb-3.5 flex flex-wrap gap-x-2.5 gap-y-1 text-xs font-bold text-[var(--theme-card-muted)]">
          {technologies.map((technology) => (
            <li key={technology} className="flex items-center gap-2.5 after:size-[3px] after:rounded-full after:bg-current after:opacity-65 last:after:hidden">
              {technology}
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={`${anchor}-content`}
        onClick={() => toggleCard(anchor)}
        className="
          group flex min-h-[50px] w-full scroll-mt-28 items-center justify-between gap-2 border-t border-[var(--rule)] py-2
          text-left text-sm font-extrabold underline-offset-4
        "
      >
        <span className="flex items-center gap-2">
          <span className="group-hover:underline">
            {t(`timeline.page.entries.${anchor}.${expanded ? "label" : "action"}`)}
          </span>
          {count && count > 1 && (
            <span className="min-w-[22px] rounded-full bg-[color-mix(in_srgb,var(--marker)_58%,transparent)] px-1.5 py-0.5 text-center text-xs leading-tight">
              {count}
            </span>
          )}
        </span>
        <ChevronDown size={19} strokeWidth={2.4} aria-hidden className="shrink-0 motion-safe:transition-transform group-aria-expanded:rotate-180" />
      </button>
      <div id={`${anchor}-content`} hidden={!expanded} className="pb-2.5">
        {event.section !== "professional" && event.company !== subtitle && (
          <p className="mb-3 text-sm font-semibold text-[var(--theme-card-muted)]">{event.company}</p>
        )}
        {children}
        {footer && <footer className="border-t border-[var(--rule)]">{footer}</footer>}
      </div>
    </article>
  );
}

interface ExperienceDetailsProps {
  id: string;
  label: string;
  children: ReactNode;
}

export function ExperienceDetails({ id, label, children }: ExperienceDetailsProps) {
  const { selection, toggleDetail } = useTimeline();
  const expanded = selection.detail === id;

  return (
    <>
      <button
        type="button"
        aria-expanded={expanded}
        id={`${id}-toggle`}
        aria-controls={id}
        className="group flex min-h-11 w-full scroll-mt-28 items-center justify-between gap-1.5 text-left text-[13px] font-bold underline-offset-4 hover:underline"
        onClick={() => toggleDetail(id)}
      >
        {label}
        <ChevronDown size={17} aria-hidden className="group-aria-expanded:rotate-180" />
      </button>
      <div id={id} hidden={!expanded} className="mb-3 space-y-2 border-l-[3px] border-[var(--marker)] pl-3 text-sm leading-relaxed sm:pl-4">
        {children}
      </div>
    </>
  );
}
