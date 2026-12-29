import { motion } from "framer-motion";
import { CodeXml, Languages, type LucideIcon } from "lucide-react";
import { useTranslation } from "@/services/i18n";
import {
  IFMT_ENGINEERING_EVENT_ID, IFMT_TECHNICIAN_EVENT_ID, INFLUX_EVENT_ID,
  SANTANDER_EVENT_ID, TIMELINE_EVENT_ICONS, UFMS_EVENT_ID,
} from "../../../constants";
import type { TimelineEvent, TypeColors } from "../../../types";

interface TimelineDotProps {
  type: TimelineEvent["type"];
  colors: TypeColors;
  eventId: number;
  hasDetails: boolean;
}

const studyMarkers: Partial<Record<number, { background: string; icon?: LucideIcon }>> = {
  [UFMS_EVENT_ID]: { background: "bg-[#90d4e7]" },
  [IFMT_ENGINEERING_EVENT_ID]: { background: "bg-[#ffc558]" },
  [IFMT_TECHNICIAN_EVENT_ID]: { background: "bg-[#94d6bb]" },
  [SANTANDER_EVENT_ID]: { background: "[background-color:light-dark(#ffb09a,#f6a28e)]", icon: CodeXml },
  [INFLUX_EVENT_ID]: { background: "[background-color:light-dark(#9ac7f2,#93bce0)]", icon: Languages },
};

const TimelineDot = ({
  type,
  colors,
  eventId,
  hasDetails,
}: TimelineDotProps) => {
  // Translation
  const { t } = useTranslation();

  // Derived/Memoized
  const marker = studyMarkers[eventId];
  const EventIcon = marker?.icon ?? TIMELINE_EVENT_ICONS[type];
  const background = marker?.background ?? (type === "work" ? "bg-[var(--theme-accent)]" : colors.tailwind);

  // Render
  return (
    <motion.div
      layout
      layoutId={hasDetails ? `timeline-icon-${eventId}` : undefined}
      className={`
        pointer-events-none absolute left-[18px] top-[18px] z-10 grid size-9 place-items-center
        rounded-full border-2 border-[var(--theme-border)] shadow-[2px_2px_0_var(--theme-shadow)]
        sm:left-0 sm:top-6 sm:size-11 lg:size-[52px]
        ${background}
      `}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <EventIcon role="img" aria-label={t(`timeline.labels.types.${type}`)} className="size-5 text-[var(--theme-card-ink)] sm:size-6 lg:size-7" />
    </motion.div>
  );
};

export default TimelineDot;
