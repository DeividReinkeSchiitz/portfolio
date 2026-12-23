import { motion } from "framer-motion";
import { useTranslation } from "@/services/i18n";
import { TIMELINE_EVENT_ICONS } from "../../../constants";
import type { TimelineEvent, TypeColors } from "../../../types";

interface TimelineDotProps {
  type: TimelineEvent["type"];
  colors: TypeColors;
  eventId: number;
  hasDetails: boolean;
}

const TimelineDot = ({
  type,
  colors,
  eventId,
  hasDetails,
}: TimelineDotProps) => {
  // Translation
  const { t } = useTranslation();

  // Derived/Memorized
  const EventIcon = TIMELINE_EVENT_ICONS[type];

  // Render
  return (
    <motion.div
      layout
      layoutId={hasDetails ? `timeline-icon-${eventId}` : undefined}
      className={`absolute left-4 md:left-1/2 transform md:-translate-x-1/2 z-10 
                w-10 h-10 rounded-full ${colors.tailwind} 
                flex items-center justify-center shadow-lg
                border-4 border-[var(--theme-page)]`}
      style={{ boxShadow: `0 10px 15px -3px rgba(${colors.rgb}, 0.2)` }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <EventIcon role="img" aria-label={t(`timeline.labels.types.${type}`)} size={20} className="text-[var(--theme-card-ink)]" />
    </motion.div>
  );
};

export default TimelineDot;
