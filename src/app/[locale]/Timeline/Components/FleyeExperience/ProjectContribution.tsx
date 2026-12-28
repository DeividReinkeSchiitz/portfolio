import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Trans } from "react-i18next";
import CaseStudyCover from "@/app/components/CaseStudyCover";
import { useTranslation } from "@/services/i18n";
import type { FleyeProject } from "../../fleye";

interface ProjectContributionProps {
  project: FleyeProject;
}

export default function ProjectContribution({ project }: ProjectContributionProps) {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const [expanded, setExpanded] = useState(false);

  // Derived/Memoized
  const { id, name, href, color } = project;
  const detailsId = `fleye-${id}`;
  const theme = { "--project-color": color } as CSSProperties;

  // Render
  return (
    <section
      style={theme}
      className="border-t border-[color-mix(in_srgb,currentColor_25%,transparent)] py-4 sm:py-5 lg:py-6"
    >
      <div
        className="
          relative grid grid-cols-[clamp(76px,23vw,106px)_minmax(0,1fr)] items-center gap-x-3 gap-y-2
          sm:grid-cols-[clamp(112px,18vw,158px)_minmax(0,1fr)] sm:gap-x-5 sm:gap-y-1.5 sm:pr-9 lg:gap-x-6
        "
      >
        <div className="sm:row-span-3">
          <CaseStudyCover project={project} variant="thumbnail" />
        </div>
        <h3 className="sm:self-end">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            className="
              group flex w-full scroll-mt-28 items-center justify-between gap-2 text-left
              after:absolute after:inset-0 after:rounded-lg
            "
            onClick={() => setExpanded((open) => !open)}
          >
            <span className="flex flex-col gap-x-3 gap-y-0.5 sm:flex-row sm:flex-wrap sm:items-baseline">
              <span
                className="
                  text-lg font-bold leading-tight tracking-tight decoration-[var(--project-color)] decoration-2
                  underline-offset-4 group-hover:underline group-aria-expanded:underline sm:text-xl lg:text-[22px]
                "
              >
                {name}
              </span>
              <span className="text-xs font-medium leading-snug text-[var(--theme-card-muted)] sm:text-sm">
                {t(`timeline.fleye.${id}.context`)}
              </span>
            </span>
            <ChevronDown
              aria-hidden
              className="size-5 shrink-0 group-aria-expanded:rotate-180 sm:absolute sm:right-0 sm:top-1/2 sm:size-6 sm:-translate-y-1/2"
            />
          </button>
        </h3>
        <p
          className="
            col-span-full mt-1 text-pretty text-sm leading-normal text-[var(--theme-card-muted)]
            sm:col-start-2 sm:mt-0 sm:text-base [&_strong]:text-[var(--theme-card-ink)]
          "
        >
          <Trans i18nKey={`timeline.fleye.${id}.contribution`} />
        </p>
        <Link
          href={href}
          aria-label={t("projects.labels.caseStudyFor", { name })}
          className="
            relative col-span-full -my-2 inline-flex min-h-11 scroll-mt-28 items-center gap-1.5 justify-self-start
            text-sm font-bold underline decoration-[var(--project-color)] decoration-2 underline-offset-4
            hover:decoration-current sm:col-start-2 sm:self-start
          "
        >
          {t("projects.labels.caseStudy")}
          <ArrowUpRight size={16} aria-hidden />
        </Link>
      </div>

      <div
        id={detailsId}
        hidden={!expanded}
        className="
          mt-5 space-y-2 border-l-[3px] border-[var(--project-color)] pl-4 text-pretty text-sm leading-relaxed
          text-[var(--theme-card-muted)] sm:pl-5 sm:text-[15px] [&_strong]:text-[var(--theme-card-ink)]
        "
      >
        <h4 className="text-base font-bold text-[var(--theme-card-ink)]">{t(`timeline.fleye.${id}.question`)}</h4>
        <p>{t(`timeline.fleye.${id}.decision`)}</p>
        <p><Trans i18nKey={`timeline.fleye.${id}.result`} /></p>
        {id === "capela" && <p><Trans i18nKey="timeline.fleye.capela.volume" /></p>}
      </div>
    </section>
  );
}
