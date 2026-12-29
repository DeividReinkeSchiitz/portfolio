import { BookOpen, Headphones, MessagesSquare, Pencil } from "lucide-react";
import { Trans } from "react-i18next";
import { useTranslation } from "@/services/i18n";
import type { TimelineEvent } from "../../types";
import ExperienceCard from "../ExperienceCard";
import { EnglishIllustration, JavaIllustration } from "./Illustrations";

interface TrainingExperienceProps {
  event: TimelineEvent;
}

interface TrainingSummaryProps {
  course: "santander" | "influx";
  description: string;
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

function TrainingSummary({ course, description }: TrainingSummaryProps) {
  // Derived/Memoized
  const isSantander = course === "santander";

  // Render
  return (
    <div
      className="
        my-5 grid grid-cols-[clamp(75px,22vw,106px)_minmax(0,1fr)] items-center gap-3
        min-[511px]:gap-x-4 min-[511px]:gap-y-2 sm:my-6 sm:grid-cols-[clamp(112px,18vw,158px)_minmax(0,1fr)]
        sm:gap-x-5 lg:my-7 lg:gap-x-6
      "
    >
      <div className="min-[511px]:row-span-2">
        {isSantander ? <JavaIllustration /> : <EnglishIllustration />}
      </div>
      <p className={`text-pretty text-[17px] font-bold leading-snug min-[511px]:self-end sm:text-xl lg:text-[22px] ${
        isSantander
          ? "[&_strong]:shadow-[inset_0_-0.32em_#ffb19a]"
          : "[&_strong]:whitespace-nowrap [&_strong]:shadow-[inset_0_-0.35em_#ffbc63]"
      }`}>
        <Trans i18nKey={isSantander ? "timeline.santander.selection" : "timeline.influx.completion"} />
      </p>
      <p className="col-span-full max-w-[48ch] text-pretty text-sm text-[var(--theme-card-muted)] min-[511px]:col-span-1 min-[511px]:self-start sm:text-base">
        {description}
      </p>
    </div>
  );
}

export function SantanderExperience({ event }: TrainingExperienceProps) {
  // Translation
  const { t } = useTranslation();

  // Render
  return (
    <ExperienceCard id="santander-coders" event={event}>
      <TrainingSummary course="santander" description={event.description} />
      <ul
        aria-label={t("timeline.santander.topics")}
        className="mb-5 space-y-3 border-t border-[color-mix(in_srgb,currentColor_25%,transparent)] pt-4 text-sm min-[501px]:space-y-2 sm:mb-7 sm:pt-5 sm:text-base"
      >
        {topics.map((topic) => (
          <li
            key={topic}
            className="grid items-baseline gap-x-5 gap-y-0.5 min-[501px]:grid-cols-[9em_minmax(0,1fr)]"
          >
            <strong className="flex gap-2.5 before:mt-[0.5em] before:size-[7px] before:shrink-0 before:rounded-full before:border before:border-current before:bg-[#ffb19a]">
              {t(`timeline.santander.${topic}.label`)}
            </strong>
            <span className="pl-[17px] text-pretty text-[var(--theme-card-muted)] min-[501px]:pl-0">
              {t(`timeline.santander.${topic}.content`)}
            </span>
          </li>
        ))}
      </ul>
    </ExperienceCard>
  );
}

export function InfluxExperience({ event }: TrainingExperienceProps) {
  // Translation
  const { t } = useTranslation();

  // Render
  return (
    <ExperienceCard
      id="influx"
      event={event}
      footer={
        <ul
          aria-label={t("timeline.influx.skills")}
          className="grid grid-cols-[max-content_1fr] gap-x-2 gap-y-3 text-xs min-[391px]:gap-x-5 min-[391px]:text-sm md:flex md:flex-wrap md:gap-x-6"
        >
          {languageSkills.map(({ key, Icon }) => (
            <li key={key} className="flex items-center gap-1.5">
              <Icon aria-hidden className="size-4 shrink-0 text-[#284880] min-[391px]:size-[19px]" />
              {t(`timeline.influx.${key}`)}
            </li>
          ))}
        </ul>
      }
    >
      <TrainingSummary course="influx" description={event.description} />
    </ExperienceCard>
  );
}
