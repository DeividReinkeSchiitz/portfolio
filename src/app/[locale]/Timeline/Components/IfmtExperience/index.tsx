import { ArrowUpRight } from "lucide-react";
import { Trans } from "react-i18next";
import { useTranslation, type Locale } from "@/services/i18n";
import type { IfmtProject } from "../../projects";
import type { TimelineEvent } from "../../types";
import { getTimelineTechnologyLabel } from "../../utils";
import ExperienceCard, { ExperienceDetails } from "../ExperienceCard";
import Contribution from "../ExperienceCard/Contribution";
import Conemi from "./Conemi";
import { Bricks, CircuitBoard, RobotIllustration, SilverMedal } from "./Illustrations";
import Project from "./Project";

interface IfmtExperienceProps {
  event: TimelineEvent;
  locale: Locale;
}

export function EngineeringExperience({ event, locale }: IfmtExperienceProps) {
  // Render
  return (
    <ExperienceCard
      id="ifmt-engineering"
      event={event}
      technologies={(event.technologies ?? []).map((tech) => getTimelineTechnologyLabel(tech, locale))}
    >
      <p className="my-4 text-pretty text-sm text-[var(--theme-card-muted)] sm:my-5 sm:text-base [&_strong]:whitespace-nowrap [&_strong]:text-[var(--theme-card-ink)] [&_strong]:shadow-[inset_0_-0.3em_#ffc558]">
        <Trans i18nKey="timeline.ifmt.admission" /> {event.description}
      </p>
      <Conemi locale={locale} course={event.title} />
    </ExperienceCard>
  );
}

interface TechnicianExperienceProps extends IfmtExperienceProps {
  projects: IfmtProject[];
}

export function TechnicianExperience({ event, locale, projects }: TechnicianExperienceProps) {
  // Translation
  const { t } = useTranslation();

  // Render
  return (
    <ExperienceCard
      id="ifmt-technician"
      event={event}
      technologies={(event.technologies ?? []).map((tech) => getTimelineTechnologyLabel(tech, locale))}
      footer={
        <ExperienceDetails id="ifmt-program" label={t("timeline.ifmt.more")}>
          <h3 className="mb-1 text-base font-bold text-[var(--theme-card-ink)]">{t("timeline.ifmt.degree")}</h3>
          <p>{event.description}</p>
          <a
            href="https://ifmt.edu.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 font-bold text-[#205744] underline underline-offset-4 hover:decoration-2"
          >
            {t("timeline.ifmt.institute")} <ArrowUpRight size={16} aria-hidden />
          </a>
        </ExperienceDetails>
      }
    >
      <div className="my-5 flex items-start gap-3 text-pretty sm:my-6 sm:items-center sm:gap-4">
        <SilverMedal />
        <div>
          <p className="font-bold leading-snug sm:text-lg lg:text-xl [&_strong]:font-extrabold [&_strong]:shadow-[inset_0_-0.35em_#94d6bb]">
            <Trans i18nKey="timeline.ifmt.silver" />
          </p>
          <p className="mt-1 text-sm text-[var(--theme-card-muted)] sm:text-[15px]">{t("timeline.ifmt.award")}</p>
        </div>
      </div>
      {projects.map((project) => <Project key={project.id} project={project} />)}
      <Contribution
        detailsId="ifmt-robotics"
        venue={t("timeline.ifmt.robotics.venue")}
        context="JENPEX"
        name={t("timeline.ifmt.robotics.name")}
        color="#28705a"
        ink="#205744"
        cover={<RobotIllustration />}
        summary={<Trans i18nKey="timeline.ifmt.robotics.summary" />}
        detailTitle={t("timeline.ifmt.robotics.workshops")}
      >
        <ul className="space-y-3">
          <li className="flex items-center gap-3">
            <CircuitBoard />
            <div>
              <time className="block font-bold text-[#205744]">2018</time>
              <strong>{t("timeline.ifmt.robotics.basic")}</strong>
            </div>
          </li>
          <li className="flex items-center gap-3">
            <Bricks />
            <div>
              <time className="block font-bold text-[#205744]">2019</time>
              <strong>{t("timeline.ifmt.robotics.lego")}</strong>
            </div>
          </li>
        </ul>
      </Contribution>
    </ExperienceCard>
  );
}
