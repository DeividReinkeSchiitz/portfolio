import { motion } from "framer-motion";
import { getTechnologyTagStyle } from "@/app/technology-colors";
import { getTimelineTechnologyLabel } from "../../../utils";
import { useTranslation } from "@/services/i18n";
import type { Locale } from "@/services/i18n/types";

interface TechnologyTagsProps {
  technologies: string[];
  eventId: number;
  hasDetails: boolean;
}

const TechnologyTags = ({
  technologies,
  eventId,
  hasDetails,
}: TechnologyTagsProps) => {
  // Translation
  const { i18n } = useTranslation();

  // Derived/Memoized
  const locale: Locale = i18n.resolvedLanguage === "en" ? "en" : "pt";

  // Render
  return (
    <motion.div
      layout
      layoutId={hasDetails ? `technologies-${eventId}` : undefined}
      className="flex flex-wrap gap-2"
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {technologies.map((tech) => (
        <motion.span
          layout
          key={tech}
          layoutId={hasDetails ? `tech-${eventId}-${tech}` : undefined}
          className="technology-tag cursor-default rounded-lg px-3 py-1 text-xs leading-4 text-[var(--theme-card-muted)] transition-colors group-hover:[border-color:var(--technology-color)]"
          style={getTechnologyTagStyle(tech)}
          whileHover={{ scale: 1.1, y: -2 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          {getTimelineTechnologyLabel(tech, locale)}
        </motion.span>
      ))}
    </motion.div>
  );
};

export default TechnologyTags;
