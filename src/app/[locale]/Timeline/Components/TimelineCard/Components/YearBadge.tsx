import { motion } from "framer-motion";
import Text from "@/app/components/Text";
import { TypeColors } from "../../../types";

interface YearBadgeProps {
  year: string;
  colors: TypeColors;
  eventId: number;
  hasDetails: boolean;
}

export default function YearBadge({
  year,
  colors,
  eventId,
  hasDetails,
}: YearBadgeProps) {
  return (
    <motion.div
      layout
      layoutId={hasDetails ? `year-badge-${eventId}` : undefined}
      className="mb-3 inline-flex items-center rounded-lg border bg-[var(--theme-inset)] px-3 py-1"
      style={{ borderColor: colors.solid }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <Text className="!text-sm font-semibold">{year}</Text>
    </motion.div>
  );
}
