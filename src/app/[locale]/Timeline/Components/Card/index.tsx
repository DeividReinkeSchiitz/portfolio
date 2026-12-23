"use client";

import { motion } from "framer-motion";
import { TimelineCardProps } from "../../types";
import { getTypeColors } from "../../utils";
import TimelineDot from "../TimelineCard/Components/TimelineDot";
import YearBadge from "../TimelineCard/Components/YearBadge";
import CardTitle from "../TimelineCard/Components/CardTitle";
import CompanyInfo from "../TimelineCard/Components/CompanyInfo";
import Description from "../TimelineCard/Components/Description";
import TechnologyTags from "../TimelineCard/Components/TechnologyTags";
import DetailsIndicator from "../TimelineCard/Components/DetailsIndicator";
import { useTranslation } from "@/services/i18n";

const TimelineCard = ({
  event,
  isLeft,
  index,
  onOpenDetails,
}: TimelineCardProps) => {
  // Translation
  const { t } = useTranslation();

  // Derived/Memoized
  const colors = getTypeColors(event.type);
  const hasDetails = !!(
    event.details?.fullDescription ||
    event.details?.responsibilities?.length ||
    event.details?.achievements?.length ||
    event.details?.links?.length
  );

  // Callbacks
  const handleClick = () => onOpenDetails?.(event);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  // Render
  return (
    <div
      className={`relative flex items-center w-full ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <TimelineDot
        type={event.type}
        colors={colors}
        eventId={event.id}
        hasDetails={hasDetails}
      />

      {/* Card */}
      <div
        className={`ml-16 w-full min-w-0 md:ml-0 md:w-[calc(50%-2rem)] ${
          isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
        }`}
      >
        <div
          className={hasDetails ? "portfolio-pressable cursor-pointer scroll-mt-32" : undefined}
          onClick={hasDetails ? handleClick : undefined}
          onKeyDown={hasDetails ? handleKeyDown : undefined}
          role={hasDetails ? "button" : undefined}
          {...(hasDetails && {
            "aria-label": t("timeline.labels.openDetails", {
              title: event.title,
              company: event.company,
            }),
          })}
          tabIndex={hasDetails ? 0 : undefined}
        >
          <motion.div
            layout
            layoutId={hasDetails ? `card-container-${event.id}` : undefined}
            className={`portfolio-card group relative p-4 sm:p-6 [overflow-wrap:anywhere] ${hasDetails ? "portfolio-pressable-face" : ""}`}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
          >
            <YearBadge
              year={event.year}
              colors={colors}
              eventId={event.id}
              hasDetails={hasDetails}
            />

            <CardTitle
              title={event.title}
              eventId={event.id}
              hasDetails={hasDetails}
            />

            <CompanyInfo
              company={event.company}
              location={event.location}
              colors={colors}
              eventId={event.id}
              hasDetails={hasDetails}
            />

            <Description
              description={event.description}
              eventId={event.id}
              hasDetails={hasDetails}
            />

            {event.technologies && event.technologies.length > 0 && (
              <TechnologyTags
                technologies={event.technologies}
                eventId={event.id}
                hasDetails={hasDetails}
              />
            )}

            {hasDetails && <DetailsIndicator />}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TimelineCard;
