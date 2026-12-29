import { Trans } from "react-i18next";
import CaseStudyCover from "@/app/components/CaseStudyCover";
import { useTranslation } from "@/services/i18n";
import { FLEYE_CORE_TECHNOLOGIES } from "../../constants";
import type { FleyeProject } from "../../projects";
import WorkExperience, { type ExperienceProps } from "../WorkExperience";
import Contribution from "../ExperienceCard/Contribution";

interface FleyeExperienceProps extends ExperienceProps {
  projects: FleyeProject[];
}

export default function FleyeExperience({ projects, event, onOpenDetails }: FleyeExperienceProps) {
  // Translation
  const { t } = useTranslation();

  // Render
  return (
    <WorkExperience
      employer="fleye"
      event={event}
      technologies={FLEYE_CORE_TECHNOLOGIES}
      onOpenDetails={onOpenDetails}
    >
      {projects.map((project) => (
        <Contribution
          key={project.id}
          detailsId={`fleye-${project.id}`}
          name={project.name}
          context={t(`timeline.fleye.${project.id}.context`)}
          color={project.color ?? "var(--theme-accent)"}
          cover={<CaseStudyCover project={project} variant="thumbnail" />}
          summary={<Trans i18nKey={`timeline.fleye.${project.id}.contribution`} />}
          links={[{
            href: project.href,
            label: t("projects.labels.caseStudy"),
            ariaLabel: t("projects.labels.caseStudyFor", { name: project.name }),
          }]}
          detailTitle={t(`timeline.fleye.${project.id}.question`)}
        >
          <p>{t(`timeline.fleye.${project.id}.decision`)}</p>
          <p><Trans i18nKey={`timeline.fleye.${project.id}.result`} /></p>
          {project.id === "capela" && <p><Trans i18nKey="timeline.fleye.capela.volume" /></p>}
        </Contribution>
      ))}
    </WorkExperience>
  );
}
