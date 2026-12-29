import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Trans } from "react-i18next";
import { useTranslation, type Locale } from "@/services/i18n";
import type { TimelineEvent } from "../../types";
import { getTimelineTechnologyLabel } from "../../utils";
import ExperienceCard, { ExperienceDetails } from "../ExperienceCard";

export interface ExperienceProps {
  event: TimelineEvent;
  locale: Locale;
}

interface WorkExperienceProps extends ExperienceProps {
  employer: "fleye" | "brbyte" | "azon";
  technologies: string[];
  count: number;
  children: ReactNode;
  highlights?: ReactNode;
}

export default function WorkExperience({
  employer, event, locale, technologies, count, children, highlights,
}: WorkExperienceProps) {
  const { t } = useTranslation();
  const { details } = event;

  return (
    <ExperienceCard
      event={event}
      technologies={technologies}
      count={count}
      summary={<Trans i18nKey={`timeline.${employer}.summary`} />}
      highlights={highlights}
      footer={details && (
        <ExperienceDetails id={`${employer}-role`} label={t("timeline.labels.roleDetails")}>
          <h3 className="font-extrabold">
            {employer === "fleye" ? t("timeline.labels.overview") : t(`timeline.${employer}.roleTitle`)}
          </h3>
          <p>{details.fullDescription}</p>
          {(["responsibilities", "achievements"] as const).map((key) => (
            <div key={key}>
              <h4 className="mb-1 font-extrabold">{t(`timeline.labels.${key}`)}</h4>
              <ul className="list-disc space-y-1.5 pl-4">
                {details[key]?.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
          <h4 className="font-extrabold">{t("timeline.labels.technologies")}</h4>
          <p>{event.technologies?.map((tech) => getTimelineTechnologyLabel(tech, locale)).join(" · ")}</p>
          {event.image && (
            <div className="relative aspect-video overflow-hidden rounded-xl">
              <Image
                src={event.image}
                alt={t("timeline.labels.teamImage", { company: event.company })}
                fill
                sizes="(max-width: 640px) 100vw, 640px"
                className="object-cover"
              />
            </div>
          )}
          {details.links && (
            <div className="flex flex-wrap gap-x-4" role="group" aria-label={t("timeline.labels.relatedLinks")}>
              {details.links.map(({ label, url }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("timeline.labels.externalLink", { label })}
                  className="inline-flex min-h-11 items-center gap-1 font-bold underline underline-offset-4"
                >
                  {label}<ArrowUpRight size={15} aria-hidden />
                </a>
              ))}
            </div>
          )}
        </ExperienceDetails>
      )}
    >
      {children}
    </ExperienceCard>
  );
}
