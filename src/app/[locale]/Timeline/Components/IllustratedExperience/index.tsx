import { Trans } from "react-i18next";
import { useTranslation } from "@/services/i18n";
import { AZON_CORE_TECHNOLOGIES, BRBYTE_CORE_TECHNOLOGIES } from "../../constants";
import WorkExperience, { type ExperienceProps } from "../WorkExperience";
import Contribution from "../ExperienceCard/Contribution";
import { ApplicationIllustration, HostingIllustration, WebsiteIllustration } from "./AzonIllustrations";
import { BackendIllustration, InfrastructureIllustration, MonitoringIllustration } from "./BrByteIllustrations";

const experiences = {
  brbyte: {
    color: "#2a678d",
    technologies: BRBYTE_CORE_TECHNOLOGIES,
    contributions: [
      { topic: "brbyte.monitoring", Illustration: MonitoringIllustration },
      { topic: "brbyte.backend", Illustration: BackendIllustration },
      { topic: "brbyte.infrastructure", Illustration: InfrastructureIllustration },
    ],
  },
  azon: {
    color: "#b4512a",
    technologies: AZON_CORE_TECHNOLOGIES,
    contributions: [
      { topic: "azon.websites", Illustration: WebsiteIllustration },
      { topic: "azon.applications", Illustration: ApplicationIllustration },
      { topic: "azon.hosting", Illustration: HostingIllustration },
    ],
  },
} as const;

interface IllustratedExperienceProps extends ExperienceProps {
  employer: keyof typeof experiences;
}

export default function IllustratedExperience({ employer, event, onOpenDetails }: IllustratedExperienceProps) {
  // Translation
  const { t } = useTranslation();

  // Derived/Memoized
  const { color, technologies, contributions } = experiences[employer];

  // Render
  return (
    <WorkExperience
      employer={employer}
      event={event}
      technologies={technologies}
      roleSummary={{
        title: t(`timeline.${employer}.roleTitle`),
        linkLabel: t("timeline.labels.roleLink"),
      }}
      onOpenDetails={onOpenDetails}
    >
      {contributions.map(({ topic, Illustration }) => (
        <Contribution
          key={topic}
          detailsId={topic.replace(".", "-")}
          name={t(`timeline.${topic}.name`)}
          context={t(`timeline.${topic}.context`)}
          color={color}
          cover={<Illustration />}
          summary={<Trans i18nKey={`timeline.${topic}.contribution`} />}
          detailTitle={t(`timeline.${topic}.question`)}
        >
          <p><Trans i18nKey={`timeline.${topic}.answer`} /></p>
        </Contribution>
      ))}
    </WorkExperience>
  );
}
