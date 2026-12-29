import { ArrowUpRight } from "lucide-react";
import { Trans } from "react-i18next";
import { useTranslation, type Locale } from "@/services/i18n";
import type { TimelineEvent } from "../../types";
import { getTimelineTechnologyLabel } from "../../utils";
import ExperienceCard, { ExperienceDetails } from "../ExperienceCard";
import Contribution from "../ExperienceCard/Contribution";
import {
  LabelSearchIllustration,
  PaperIllustration,
  PosterIllustration,
  ThesisIllustration,
  TrophyIllustration,
} from "./Illustrations";
import { LabelSelection, RouteExample } from "./ShortestPaths";
import { SearchTreeResults, ThesisComparison } from "./CourseAssignment";

interface UfmsExperienceProps {
  event: TimelineEvent;
  locale: Locale;
}

export default function UfmsExperience({ event, locale }: UfmsExperienceProps) {
  // Translation
  const { t } = useTranslation();

  // Derived/Memoized
  const publications = [
    {
      key: "integra2026",
      context: t("timeline.ufms.scholarship"),
      href: "https://integra.ufms.br/programacao-presencial-das-sessoes-tecnicas-2026/#:~:text=PYOGS.150826",
      Illustration: PosterIllustration,
      details: (
        <>
          <RouteExample />
          <p><Trans i18nKey="timeline.ufms.integra2026.funding" /></p>
        </>
      ),
    },
    {
      key: "sbpo",
      context: t("timeline.ufms.scholarship"),
      href: `https://proceedings.science/proceedings/sbpo-2026/paper/232651?lang=${locale === "pt" ? "pt-br" : "en"}`,
      Illustration: LabelSearchIllustration,
      details: <LabelSelection />,
    },
    {
      key: "integra2025",
      context: "PIVIC",
      href: "https://integra.ufms.br/files/2025/12/Anais-do-Integra-2025.pdf#page=829",
      Illustration: PaperIllustration,
      details: <SearchTreeResults locale={locale} />,
    },
    {
      key: "thesis",
      context: t("timeline.ufms.thesis.context"),
      href: "https://repositorio.ufms.br/handle/123456789/14672",
      Illustration: ThesisIllustration,
      details: (
        <>
          <p><Trans i18nKey="timeline.ufms.thesis.approach" /></p>
          <ThesisComparison locale={locale} />
        </>
      ),
    },
  ] as const;

  // Render
  return (
    <ExperienceCard
      id="ufms"
      event={event}
      technologies={(event.technologies ?? []).map((technology) => getTimelineTechnologyLabel(technology, locale))}
      footer={<DegreeDetails description={event.description} />}
    >
      <p className="my-4 flex items-center gap-3 text-balance text-[15px] font-semibold sm:my-5 sm:text-lg lg:text-xl">
        <TrophyIllustration />
        <span className="[&_strong]:whitespace-nowrap [&_strong]:font-extrabold [&_strong]:shadow-[inset_0_-0.36em_#ffc558]">
          <Trans i18nKey="timeline.ufms.rank" />
        </span>
      </p>
      {publications.map(({ key, context, href, Illustration, details }) => (
        <Contribution
          key={key}
          detailsId={`ufms-${key}`}
          venue={t(`timeline.ufms.${key}.venue`)}
          name={t(`timeline.ufms.${key}.name`)}
          context={context}
          color="#147393"
          cover={<Illustration />}
          summary={<Trans i18nKey={`timeline.ufms.${key}.summary`} />}
          links={[{ href, label: t(`timeline.ufms.${key}.link`), external: true }]}
          detailTitle={t(`timeline.ufms.${key}.title`)}
        >
          <p className="font-semibold text-[#0a5a78]">{t(`timeline.ufms.${key}.byline`)}</p>
          <p><Trans i18nKey={`timeline.ufms.${key}.description`} /></p>
          {details}
        </Contribution>
      ))}
    </ExperienceCard>
  );
}

interface DegreeDetailsProps {
  description: string;
}

function DegreeDetails({ description }: DegreeDetailsProps) {
  // Translation
  const { t } = useTranslation();

  // Render
  return (
    <ExperienceDetails id="ufms-degree" label={t("timeline.ufms.more")}>
      <h3 className="mb-1 text-base font-bold text-[var(--theme-card-ink)]">{t("timeline.ufms.degree")}</h3>
      <p>{description}</p>
      <div className="flex flex-wrap gap-x-5">
        <SourceLink href="https://www.facom.ufms.br/laboratorios/#:~:text=Laborat%C3%B3rio%20de%20Experimenta%C3%A7%C3%A3o%20Algor%C3%ADtmica" label={t("timeline.ufms.lab")} />
        <SourceLink href="https://www.facom.ufms.br/" label="FACOM" />
        <SourceLink href="https://www.ufms.br/" label="UFMS" />
      </div>
      <h3 className="mb-1 mt-2 border-t border-[color-mix(in_srgb,currentColor_20%,transparent)] pt-3 text-base font-bold text-[var(--theme-card-ink)]">
        {t("timeline.ufms.vm")}
      </h3>
      <p>{t("timeline.ufms.vmDescription")}</p>
      <SourceLink href="https://github.com/DeividReinkeSchiitz/vm" label={t("timeline.ufms.code")} />
    </ExperienceDetails>
  );
}

interface SourceLinkProps {
  href: string;
  label: string;
}

const SourceLink = ({ href, label }: SourceLinkProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex min-h-11 items-center gap-1 font-bold text-[#0a5a78] underline underline-offset-4 hover:decoration-2"
  >
    {label} <ArrowUpRight size={16} aria-hidden />
  </a>
);
