"use client";

import { useState, useMemo } from "react";
import { LayoutGroup } from "framer-motion";
import PageHeader from "@/app/components/PageHeader";
import { useTranslation } from "@/services/i18n";
import TimelineCard from "../Card";
import TimelineFooter from "../TimelineFooter";
import TimelineDetailModal from "../TimelineDetailModal";
import { timelineData, TIMELINE_HEADER_ICONS } from "../../constants";
import type { TimelineEvent } from "../../types";
import { getLocalizedTimelineEvents, getTypeColors } from "../../utils";
import type { TimelineContentProps } from "./types";

const TimelineContent = ({ locale }: TimelineContentProps) => {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null);

  // Derived/Memoized
  const events = getLocalizedTimelineEvents(locale);
  const selectedEvent = events.find((event) => event.id === selectedEventId) ?? null;

  // Generate dynamic gradient from timeline event colors in exact order
  const centerLineGradient = useMemo(() => {
    const colors = timelineData.map((event) => getTypeColors(event.type).solid);

    if (colors.length === 1) {
      return `linear-gradient(to bottom, ${colors[0]}, ${colors[0]})`;
    }

    const stops = colors
      .map((color, i) => {
        const percentage = (i / (colors.length - 1)) * 100;
        return `${color} ${percentage}%`;
      })
      .join(", ");

    return `linear-gradient(to bottom, ${stops})`;
  }, []);

  // Callbacks
  const handleOpenDetails = (event: TimelineEvent) => setSelectedEventId(event.id);
  const handleCloseDetails = () => setSelectedEventId(null);

  // Render
  return (
    <LayoutGroup>
      <main className="relative min-h-screen text-[var(--theme-ink)]">
        <PageHeader
          title={t("timeline.page.title")}
          description={t("timeline.page.description")}
          icons={TIMELINE_HEADER_ICONS}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Timeline Container */}
          <div className="relative mt-16">
            {/* Center Line (Desktop) */}
            <div
              className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-[2px] h-full opacity-20"
              style={{ background: centerLineGradient }}
            />

            {/* Timeline Events */}
            <div className="space-y-12 p-4 lg:p-10">
              {events.map((event, index) => (
                <TimelineCard
                  key={event.id}
                  event={event}
                  isLeft={index % 2 === 0}
                  index={index}
                  onOpenDetails={handleOpenDetails}
                />
              ))}
            </div>
          </div>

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
};

export default TimelineContent;
