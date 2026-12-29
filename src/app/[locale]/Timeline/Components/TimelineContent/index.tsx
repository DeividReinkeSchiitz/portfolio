"use client";

import { Trans } from "react-i18next";
import { useTranslation } from "@/services/i18n";
import FleyeExperience from "../FleyeExperience";
import IllustratedExperience from "../IllustratedExperience";
import UfmsExperience from "../UfmsExperience";
import { EngineeringExperience, TechnicianExperience } from "../IfmtExperience";
import { InfluxExperience, SantanderExperience } from "../TrainingExperience";
import TimelineFooter from "../TimelineFooter";
import type { TimelineEvent } from "../../types";
import { getLocalizedTimelineEvents } from "../../utils";
import Navigation from "./Navigation";
import { sections } from "./markers";
import { TimelineContext, useTimelineSelection } from "./selection";
import type { TimelineContentProps } from "./types";

export default function TimelineContent({ locale, fleyeProjects, ifmtProjects }: TimelineContentProps) {
  const { t } = useTranslation();
  const timeline = useTimelineSelection();
  const events = getLocalizedTimelineEvents(locale);
  const current = events.find((event) => event.anchor === timeline.selection.anchor)!;

  function renderEvent(event: TimelineEvent) {
    switch (event.anchor) {
      case "fleye":
        return <FleyeExperience event={event} projects={fleyeProjects} locale={locale} />;
      case "brbyte":
      case "azon":
        return <IllustratedExperience employer={event.anchor} event={event} locale={locale} />;
      case "ufms":
        return <UfmsExperience event={event} locale={locale} />;
      case "ifmt-engineering":
        return <EngineeringExperience event={event} locale={locale} />;
      case "ifmt-technician":
        return <TechnicianExperience event={event} locale={locale} projects={ifmtProjects} />;
      case "santander-coders":
        return <SantanderExperience event={event} />;
      case "influx":
        return <InfluxExperience event={event} />;
    }
  }

  return (
    <TimelineContext.Provider value={timeline}>
      <main className="mx-auto min-h-screen w-full max-w-[1040px] px-4 pt-28 text-[var(--theme-ink)] sm:px-7 sm:pt-32 lg:px-12">
        <header className="mb-5 flex items-center justify-center gap-2.5 sm:mb-8 sm:gap-3.5">
          <h1 className="
            text-center text-[clamp(25px,7.5vw,34px)] leading-[1.13] tracking-tight [font-family:var(--font-righteous)]
            sm:text-[clamp(32px,5vw,48px)] [&_strong]:relative [&_strong]:font-normal
            [&_strong]:after:absolute [&_strong]:after:inset-x-0 [&_strong]:after:-bottom-[3px] [&_strong]:after:h-1
            [&_strong]:after:-rotate-2 [&_strong]:after:rounded-[70%_25%_65%_22%] [&_strong]:after:bg-[var(--theme-page-accent)]
            sm:[&_strong]:after:h-1.5
          ">
            <Trans i18nKey="timeline.page.title" />
          </h1>
          <svg
            aria-hidden
            viewBox="0 0 76 54"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-[12vw] rotate-[5deg] text-[var(--theme-page-accent)] sm:w-[clamp(46px,7vw,75px)]"
          >
            <path d="M13 30S2 19 2 13a11 11 0 1 1 22 0c0 6-11 17-11 17Z" />
            <circle cx="13" cy="13" r="3.8" />
            <path d="M13 30C52 21 68 27 43 35S-12 58 67 48" strokeDasharray="4 4" />
            <path d="M68 48s-6-6-6-10a6 6 0 1 1 12 0c0 4-6 10-6 10Z" />
            <circle cx="68" cy="38" r="1.4" fill="currentColor" />
          </svg>
        </header>
        <div className="sm:grid sm:grid-cols-[clamp(150px,22vw,210px)_minmax(0,1fr)] sm:gap-[clamp(20px,4vw,44px)]">
          <Navigation events={events} section={current.section} />
          <div className="min-w-0">
            {sections.map((section) => (
              <ol
                key={section}
                id={`timeline-${section}`}
                aria-label={t(`timeline.page.${section}`)}
                hidden={section !== current.section}
                className="space-y-[18px] sm:space-y-[22px] [&>li:first-child>article]:scroll-mt-64"
              >
                {events.filter((event) => event.section === section).map((event) => (
                  <li key={event.id}>{renderEvent(event)}</li>
                ))}
              </ol>
            ))}
          </div>
        </div>
        <TimelineFooter />
      </main>
    </TimelineContext.Provider>
  );
}
