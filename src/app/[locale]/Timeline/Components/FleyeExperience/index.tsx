import Image from "next/image";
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

function CapelaMetrics() {
  const { t } = useTranslation();
  const metrics = [
    [t("timeline.fleye.metrics.users"), t("timeline.fleye.metrics.audience")],
    [t("timeline.fleye.metrics.reduction"), t("timeline.fleye.metrics.impact")],
  ];

  return (
    <div className="mb-4 grid grid-cols-[0.9fr_1.25fr] gap-3 lg:items-center lg:gap-4">
      {metrics.map(([value, label]) => (
        <p
          key={value}
          className="
            flex flex-col items-start gap-1 text-pretty text-xs font-semibold leading-snug
            last:border-l last:border-[var(--rule)] last:pl-3
            lg:flex-row lg:items-center lg:gap-3 lg:text-[13px] lg:last:pl-5
          "
        >
          <strong className="
            whitespace-nowrap text-[25px] font-normal leading-[1.15] tracking-tight
            shadow-[inset_0_-0.3em_0_var(--marker)] [font-family:var(--font-righteous)] md:text-[28px] lg:text-[32px]
          ">
            {value}
          </strong>
          <span>{label}</span>
        </p>
      ))}
    </div>
  );
}

export default function FleyeExperience({ projects, ...props }: FleyeExperienceProps) {
  const { t } = useTranslation();

  return (
    <WorkExperience
      {...props}
      employer="fleye"
      technologies={FLEYE_CORE_TECHNOLOGIES}
      count={projects.length}
      highlights={<CapelaMetrics />}
    >
      {projects.map((project) => (
        <Contribution
          key={project.id}
          detailsId={`fleye-${project.id}`}
          name={project.name}
          context={t(`timeline.fleye.${project.id}.context`)}
          color={project.color ?? "var(--theme-accent)"}
          cover={<Image src={project.icon} alt="" width={36} height={36} unoptimized className="rounded-[10px]" />}
          preview={<CaseStudyCover project={project} variant="thumbnail" />}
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
