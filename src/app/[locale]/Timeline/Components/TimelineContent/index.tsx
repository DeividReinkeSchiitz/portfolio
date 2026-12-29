"use client";

import { Fragment, useState } from "react";
import { LayoutGroup } from "framer-motion";
import { Trans } from "react-i18next";
import PageHeader from "@/app/components/PageHeader";
import FloatingIcons from "@/app/components/PageHeader/FloatingIcons";
import { useTranslation } from "@/services/i18n";
import TimelineCard from "../Card";
import FleyeExperience from "../FleyeExperience";
import IllustratedExperience from "../IllustratedExperience";
import UfmsExperience from "../UfmsExperience";
import { EngineeringExperience, TechnicianExperience } from "../IfmtExperience";
import { InfluxExperience, SantanderExperience } from "../TrainingExperience";
import TimelineDot from "../TimelineCard/Components/TimelineDot";
import TimelineFooter from "../TimelineFooter";
import TimelineDetailModal from "../TimelineDetailModal";
import {
  AZON_EVENT_ID, BRBYTE_EVENT_ID, FLEYE_EVENT_ID, IFMT_ENGINEERING_EVENT_ID,
  IFMT_TECHNICIAN_EVENT_ID, INFLUX_EVENT_ID, SANTANDER_EVENT_ID, TIMELINE_HEADER_ICONS, UFMS_EVENT_ID,
} from "../../constants";
import type { TimelineEvent } from "../../types";
import { getLocalizedTimelineEvents, getTypeColors } from "../../utils";
import type { TimelineContentProps } from "./types";

const sections = ["professional", "education", "training"] as const;

function TimelineContent({ locale, fleyeProjects, ifmtProjects }: TimelineContentProps) {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null);

  // Derived/Memoized
  const events = getLocalizedTimelineEvents(locale);
  const selectedEvent = events.find((event) => event.id === selectedEventId) ?? null;

  // Callbacks
  const handleOpenDetails = (event: TimelineEvent) => setSelectedEventId(event.id);
  const handleCloseDetails = () => setSelectedEventId(null);

  function renderEvent(event: TimelineEvent) {
    switch (event.id) {
      case FLEYE_EVENT_ID:
        return <FleyeExperience event={event} projects={fleyeProjects} onOpenDetails={handleOpenDetails} />;
      case BRBYTE_EVENT_ID:
        return <IllustratedExperience employer="brbyte" event={event} onOpenDetails={handleOpenDetails} />;
      case AZON_EVENT_ID:
        return <IllustratedExperience employer="azon" event={event} onOpenDetails={handleOpenDetails} />;
      case UFMS_EVENT_ID:
        return <UfmsExperience event={event} locale={locale} />;
      case IFMT_ENGINEERING_EVENT_ID:
        return <EngineeringExperience event={event} locale={locale} />;
      case IFMT_TECHNICIAN_EVENT_ID:
        return <TechnicianExperience event={event} locale={locale} projects={ifmtProjects} />;
      case SANTANDER_EVENT_ID:
        return <SantanderExperience event={event} />;
      case INFLUX_EVENT_ID:
        return <InfluxExperience event={event} />;
      default:
        return <TimelineCard event={event} onOpenDetails={handleOpenDetails} />;
    }
  }

  // Render
  return (
    <LayoutGroup>
      <main className="relative min-h-screen text-[var(--theme-ink)]">
        <PageHeader title={t("timeline.page.title")} icons={TIMELINE_HEADER_ICONS} />
        <div className="relative z-10 mx-auto max-w-[986px] px-4 sm:px-8">
          {sections.map((section) => (
            <Fragment key={section}>
              {section !== "professional" && (
                <div className="relative mx-auto mb-8 mt-16 w-fit sm:mb-10 sm:mt-20">
                  <h2 className="text-balance text-center text-3xl [font-family:var(--font-righteous)] sm:text-[40px] sm:leading-tight [&_strong]:font-normal [&_strong]:underline [&_strong]:decoration-[var(--theme-page-accent)] [&_strong]:underline-offset-4">
                    <Trans i18nKey={`timeline.page.${section}`} />
                  </h2>
                  <FloatingIcons icons={TIMELINE_HEADER_ICONS} />
                </div>
              )}
              <ol className="space-y-8 sm:space-y-10">
                {events.filter((event) => event.section === section).map((event) => (
                  <li
                    key={event.id}
                    className="
                      relative sm:pl-16 lg:pl-20
                      sm:before:absolute sm:before:-bottom-20 sm:before:left-[21px] sm:before:top-10
                      sm:before:w-0.5 sm:before:bg-[var(--theme-muted)] sm:before:opacity-40
                      sm:last:before:hidden lg:before:left-[25px]
                    "
                  >
                    <TimelineDot
                      type={event.type}
                      colors={getTypeColors(event.type)}
                      eventId={event.id}
                      hasDetails={!!event.details}
                    />
                    {renderEvent(event)}
                  </li>
                ))}
              </ol>
            </Fragment>
          ))}
          <TimelineFooter />
        </div>

        {/* Detail Modal */}
        <TimelineDetailModal
          event={selectedEvent}
          isOpen={!!selectedEvent}
          onClose={handleCloseDetails}
        />
      </main>
    </LayoutGroup>
  );
}

export default TimelineContent;
