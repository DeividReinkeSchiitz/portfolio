"use client";

import { useState } from "react";
import { LayoutGroup } from "framer-motion";
import PageHeader from "@/app/components/PageHeader";
import { useTranslation } from "@/services/i18n";
import TimelineCard from "../Card";
import FleyeExperience from "../FleyeExperience";
import IllustratedExperience from "../IllustratedExperience";
import TimelineDot from "../TimelineCard/Components/TimelineDot";
import TimelineFooter from "../TimelineFooter";
import TimelineDetailModal from "../TimelineDetailModal";
import { AZON_EVENT_ID, BRBYTE_EVENT_ID, FLEYE_EVENT_ID, TIMELINE_HEADER_ICONS } from "../../constants";
import type { TimelineEvent } from "../../types";
import { getLocalizedTimelineEvents, getTypeColors } from "../../utils";
import type { TimelineContentProps } from "./types";

function TimelineContent({ locale, fleyeProjects }: TimelineContentProps) {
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
          <ol className="space-y-8 sm:space-y-10">
            {events.map((event) => (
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
