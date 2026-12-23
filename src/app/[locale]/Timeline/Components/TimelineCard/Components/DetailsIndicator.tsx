import { ChevronDown } from "lucide-react";
import { useTranslation } from "@/services/i18n";

const DetailsIndicator = () => {
  // Translation
  const { t } = useTranslation();

  // Render
  return (
    <div className="mt-4 flex items-center justify-center gap-2 text-sm leading-5 group-hover:underline group-hover:underline-offset-4">
      <span>{t("timeline.labels.viewDetails")}</span>
      <ChevronDown aria-hidden="true" size={16} className="shrink-0 text-[var(--theme-detail)]" />
    </div>
  );
};

export default DetailsIndicator;
