import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Trans } from "react-i18next";
import { useTranslation } from "@/services/i18n";
import type { TimelineEvent } from "../../types";
import ExperienceCard, { ExperienceDetails } from "../ExperienceCard";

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

  // Derived/Memoized
  const detailsButton = (
    <RoleDetailsButton label={roleSummary?.linkLabel ?? t("timeline.labels.roleDetails")} onClick={() => onOpenDetails(event)} />
  );

  // Render
  return (
    <ExperienceCard
      id={employer}
      event={event}
      technologies={technologies}
      footer={roleSummary ? (
        <ExperienceDetails id={`${employer}-role`} label={t("timeline.labels.roleDetails")}>
          <h3 className="mb-1 text-base font-bold text-[var(--theme-card-ink)]">{roleSummary.title}</h3>
          <p>{event.details?.fullDescription}</p>
          {detailsButton}
        </ExperienceDetails>
      ) : detailsButton}
    >
      <p className="mb-4 mt-3 text-pretty text-sm leading-relaxed text-[var(--theme-card-muted)] sm:mb-6 sm:mt-5 sm:text-base [&_strong]:text-[var(--theme-card-ink)]">
        <Trans i18nKey={`timeline.${employer}.summary`} />
      </p>
      {children}
    </ExperienceCard>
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
