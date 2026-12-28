import Text from "@/app/components/Text";
import Link from "next/link";
import { useTranslation } from "@/services/i18n";
import type { Locale } from "@/services/i18n/types";
import { getLocalizedPath } from "@/services/i18n/utils";

const TimelineFooter = () => {
  // Translation
  const { t, i18n } = useTranslation();

  // Derived/Memoized
  const locale: Locale = i18n.resolvedLanguage === "en" ? "en" : "pt";

  // Render
  return (
    <div className="mt-16 px-4 pb-12 text-center">
      <Text className="mb-4 !text-lg font-normal leading-7 text-[var(--theme-muted)]">
        {t("timeline.footer.invitation")}
      </Text>
      <Link
        href={getLocalizedPath("/Contact", locale)}
        className="portfolio-pressable inline-flex"
      >
        <span className="portfolio-pressable-face portfolio-secondary-face flex min-h-12 items-center px-6 py-3 font-semibold">
          {t("timeline.footer.connect")}
        </span>
      </Link>
    </div>
  );
};

export default TimelineFooter;
