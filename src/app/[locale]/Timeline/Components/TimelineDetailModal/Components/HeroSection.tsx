import { motion } from "framer-motion";
import Text from "@/app/components/Text";
import { getTechnologyTagStyle } from "@/app/technology-colors";
import { TIMELINE_EVENT_ICONS } from "../../../constants";
import type { TimelineEvent, TypeColors } from "../../../types";
import { getTimelineTechnologyLabel } from "../../../utils";
import { useTranslation } from "@/services/i18n";
import type { Locale } from "@/services/i18n/types";

interface HeroSectionProps {
  event: TimelineEvent;
  colors: TypeColors;
}

const HeroSection = ({ event, colors }: HeroSectionProps) => {
  // Translation
  const { t, i18n } = useTranslation();

  // Derived/Memoized
  const locale: Locale = i18n.resolvedLanguage === "en" ? "en" : "pt";
  const EventIcon = TIMELINE_EVENT_ICONS[event.type];

  // Render
  return (
    <div
      className="portfolio-card relative p-4 sm:p-8 md:p-12"
    >
      <div className="relative">
        <motion.div
          layout
          layoutId={`timeline-icon-${event.id}`}
          className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${colors.tailwind} mb-6`}
          style={{
            boxShadow: `0 10px 30px -5px rgba(${colors.rgb}, 0.4)`,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <EventIcon role="img" aria-label={t(`timeline.labels.types.${event.type}`)} size={32} className="text-[var(--theme-card-ink)]" />
        </motion.div>
        {/* Year Badge */}
        <motion.div
          layout
          layoutId={`year-badge-${event.id}`}
          className="mb-4 ml-4 inline-flex items-center rounded-lg bg-[var(--theme-inset)] px-4 py-2 text-sm sm:ml-6"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <Text className="!text-sm font-bold">{event.year}</Text>
        </motion.div>
        {/* Title */}
        <motion.div
          layout
          layoutId={`title-${event.id}`}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <Text className="!text-3xl md:!text-4xl font-bold mb-3 leading-tight">
            {event.title}
          </Text>
        </motion.div>
        {/* Company & Location */}
        <motion.div
          layout
          layoutId={`company-${event.id}`}
          className="mb-4 flex flex-col items-start gap-1 min-[380px]:flex-row min-[380px]:flex-wrap min-[380px]:items-center min-[380px]:gap-3"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <Text className="!text-lg font-semibold">
            {event.company}
          </Text>
          {event.location && (
            <>
              <span aria-hidden="true" className="hidden size-2 rounded-full min-[380px]:block" style={{ backgroundColor: colors.solid }} />
              <Text className="text-[var(--theme-card-muted)]">{event.location}</Text>
            </>
          )}
        </motion.div>
        {/* Short Description */}
        <motion.div
          layout
          layoutId={`description-${event.id}`}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <Text className="max-w-2xl leading-relaxed text-[var(--theme-card-muted)] md:!text-lg">
            {event.description}
          </Text>
        </motion.div>
        {/* Technologies */}
        {event.technologies && event.technologies.length > 0 && (
          <motion.div
            layout
            layoutId={`technologies-${event.id}`}
            className="flex flex-wrap gap-2 mt-6"
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
          >
            {event.technologies.map((tech) => (
              <motion.span
                layout
                key={tech}
                layoutId={`tech-${event.id}-${tech}`}
                className="technology-tag rounded-lg px-4 py-2 text-sm font-medium"
                style={getTechnologyTagStyle(tech)}
                whileHover={{ scale: 1.05 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 25,
                }}
              >
                {getTimelineTechnologyLabel(tech, locale)}
              </motion.span>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default HeroSection;
