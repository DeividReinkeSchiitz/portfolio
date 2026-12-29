import { BookOpen, Headphones, MessagesSquare, Pencil } from "lucide-react";
import { Trans } from "react-i18next";
import { useTranslation } from "@/services/i18n";
import type { TimelineEvent } from "../../types";
import ExperienceCard from "../ExperienceCard";
import { EnglishIllustration, JavaIllustration } from "./Illustrations";

interface TrainingExperienceProps {
  event: TimelineEvent;
}

const topics = [
  "frameworks", "persistence", "architecture", "testing", "build", "versionControl", "infrastructure",
] as const;

const languageSkills = [
  { key: "speaking", Icon: MessagesSquare },
  { key: "listening", Icon: Headphones },
  { key: "reading", Icon: BookOpen },
  { key: "writing", Icon: Pencil },
] as const;

export function SantanderExperience({ event }: TrainingExperienceProps) {
  const { t } = useTranslation();

  return (
    <ExperienceCard
      event={event}
      summary={<><Trans i18nKey="timeline.santander.selection" />. {event.description}</>}
      technologies={["Java", "Spring Boot", "JPA", "JUnit"]}
    >
      <div className="mb-3 grid items-start gap-4 md:grid-cols-[100px_minmax(0,1fr)]">
        <div className="mx-auto w-24"><JavaIllustration /></div>
        <ul aria-label={t("timeline.santander.topics")} className="space-y-2 text-sm">
          {topics.map((topic) => (
            <li key={topic} className="grid gap-x-4 gap-y-0.5 lg:grid-cols-[8em_minmax(0,1fr)]">
              <strong>{t(`timeline.santander.${topic}.label`)}</strong>
              <span className="text-[var(--theme-card-muted)]">{t(`timeline.santander.${topic}.content`)}</span>
            </li>
          ))}
        </ul>
      </div>
    </ExperienceCard>
  );
}

export function InfluxExperience({ event }: TrainingExperienceProps) {
  const { t } = useTranslation();

  return (
    <ExperienceCard event={event} summary={<><Trans i18nKey="timeline.influx.completion" />. {event.description}</>}>
      <div className="mb-3 flex flex-wrap items-center gap-5">
        <div className="w-24"><EnglishIllustration /></div>
        <ul aria-label={t("timeline.influx.skills")} className="grid gap-x-4 gap-y-3 text-sm font-semibold min-[390px]:grid-cols-2">
          {languageSkills.map(({ key, Icon }) => (
            <li key={key} className="flex items-center gap-2">
              <Icon aria-hidden size={18} className="shrink-0 text-[#284880]" />
              {t(`timeline.influx.${key}`)}
            </li>
          ))}
        </ul>
      </div>
    </ExperienceCard>
  );
}
