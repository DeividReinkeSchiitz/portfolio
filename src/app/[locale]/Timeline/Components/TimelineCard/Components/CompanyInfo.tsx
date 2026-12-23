import { motion } from "framer-motion";
import Text from "@/app/components/Text";
import { TypeColors } from "../../../types";

interface CompanyInfoProps {
  company: string;
  location?: string;
  colors: TypeColors;
  eventId: number;
  hasDetails: boolean;
}

export default function CompanyInfo({
  company,
  location,
  colors,
  eventId,
  hasDetails,
}: CompanyInfoProps) {
  return (
    <motion.div
      layout
      layoutId={hasDetails ? `company-${eventId}` : undefined}
      className="mb-3 flex flex-wrap items-center gap-2"
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <Text className="font-semibold">{company}</Text>
      {location && (
        <>
          <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: colors.solid }} />
          <Text className="!text-sm text-[var(--theme-card-muted)]">{location}</Text>
        </>
      )}
    </motion.div>
  );
}
