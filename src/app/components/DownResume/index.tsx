"use client";

import { Download } from "lucide-react";
import ReactGA from "react-ga4";
import { useTranslation } from "@/services/i18n";
import { normalizeLocale } from "@/services/i18n/utils";
import { RESUME_DOWNLOAD_PATHS } from "./constants";
import type { DownResumeProps } from "./types";

const DownResume = ({ className }: DownResumeProps) => {
  // Translation
  const { t, i18n } = useTranslation();

  // Derived/Memoized
  const locale = normalizeLocale(i18n.resolvedLanguage) ?? "pt";

  // Callbacks
  const handleDownload = () => {
    if (process.env.NODE_ENV !== "production") return;
    ReactGA.event({ category: "Resume", action: "Download", label: `Resume Download (${locale})` });
  };

  // Render
  return (
    <a
      className={`portfolio-pressable portfolio-primary inline-flex ${className ?? ""}`}
      href={RESUME_DOWNLOAD_PATHS[locale]}
      download
      onClick={handleDownload}
    >
      <span className="portfolio-pressable-face portfolio-primary-face flex min-h-12 flex-1 items-center justify-center gap-2 px-4 py-3 font-semibold">
        <Download aria-hidden="true" size={20} className="shrink-0" />
        {t("common.resume.download")}
      </span>
    </a>
  );
};

export default DownResume;
