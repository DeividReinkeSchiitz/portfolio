import { Trans } from "react-i18next";
import { useTranslation } from "@/services/i18n";
import { BRBYTE_CORE_TECHNOLOGIES } from "../../constants";
import WorkExperience, { type ExperienceProps } from "../WorkExperience";
import Contribution from "../WorkExperience/Contribution";
import { BackendIllustration, InfrastructureIllustration, MonitoringIllustration } from "./Illustrations";

const contributions = [
  { id: "monitoring", Illustration: MonitoringIllustration },
  { id: "backend", Illustration: BackendIllustration },
  { id: "infrastructure", Illustration: InfrastructureIllustration },
] as const;

export default function BrByteExperience({ event, onOpenDetails }: ExperienceProps) {
  // Translation
  const { t } = useTranslation();

  // Render
  return (
    <WorkExperience
      employer="brbyte"
      event={event}
      technologies={BRBYTE_CORE_TECHNOLOGIES}
      roleSummary={{
        title: t("timeline.brbyte.roleTitle"),
        linkLabel: t("timeline.brbyte.roleLink"),
      }}
      onOpenDetails={onOpenDetails}
    >
      {contributions.map(({ id, Illustration }) => (
        <Contribution
          key={id}
          detailsId={`brbyte-${id}`}
          name={t(`timeline.brbyte.${id}.name`)}
          context={t(`timeline.brbyte.${id}.context`)}
          color="#2a678d"
          cover={<Illustration />}
          summary={<Trans i18nKey={`timeline.brbyte.${id}.contribution`} />}
          question={t(`timeline.brbyte.${id}.question`)}
        >
          <p><Trans i18nKey={`timeline.brbyte.${id}.answer`} /></p>
        </Contribution>
      ))}
    </WorkExperience>
  );
}
