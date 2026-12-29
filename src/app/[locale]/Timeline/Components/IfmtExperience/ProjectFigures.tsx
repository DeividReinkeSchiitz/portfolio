import Image from "next/image";
import { useState } from "react";
import { Trans } from "react-i18next";
import { useTranslation } from "@/services/i18n";
import ResearchFigure, { Finding } from "../ExperienceCard/ResearchFigure";
import { ElectronWindow, NativeModule, SerialBoard } from "./Illustrations";

const mobileScreens = {
  "pill-dispenser": {
    first: "/ifmt/pill-alarm.webp",
    second: "/ifmt/pill-schedule.webp",
    backdrop: "bg-[#cbe6eb]",
  },
  qacademic: {
    first: "/ifmt/qacademic-grades.webp",
    second: "/ifmt/qacademic-materials.webp",
    backdrop: "bg-[#cef1d5]",
  },
};

interface MobileScreensProps {
  projectId: keyof typeof mobileScreens;
}

export function MobileScreens({ projectId }: MobileScreensProps) {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const [second, setSecond] = useState(false);

  // Derived/Memoized
  const screens = mobileScreens[projectId];
  const selected = second ? "second" : "first";

  // Render
  return (
    <ResearchFigure
      title={t(`timeline.ifmt.${projectId}.title`)}
      controls={{
        choices: [t(`timeline.ifmt.${projectId}.first`), t(`timeline.ifmt.${projectId}.second`)],
        second,
        onChange: setSecond,
      }}
    >
      <div className="mt-4 grid items-center gap-3 sm:grid-cols-2 sm:gap-5">
        <div className={`rounded-lg p-2.5 ${screens.backdrop}`}>
          <Image
            src={screens[selected]}
            alt={t(`timeline.ifmt.${projectId}.${selected}Alt`)}
            width={660}
            height={470}
            unoptimized
            className="mx-auto w-full max-w-[320px] object-contain"
          />
        </div>
        <div role="status">
          <strong className="text-sm sm:text-[15px]">{t(`timeline.ifmt.${projectId}.${selected}Title`)}</strong>
          <p className="mt-1 text-[var(--theme-card-muted)]">{t(`timeline.ifmt.${projectId}.${selected}Text`)}</p>
        </div>
      </div>
    </ResearchFigure>
  );
}

interface FlowArrowProps {
  reverse: boolean;
}

const FlowArrow = ({ reverse }: FlowArrowProps) => (
  <svg
    viewBox="0 0 46 20"
    aria-hidden
    className={`w-full text-[var(--project-ink)] ${reverse ? "rotate-180" : ""}`}
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
  >
    <path d="M2 10h41M35 2l8 8-8 8" />
  </svg>
);

export function SerialFlow() {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const [reading, setReading] = useState(false);

  // Render
  return (
    <ResearchFigure
      title={t("timeline.ifmt.comportc.title")}
      controls={{
        choices: [t("timeline.ifmt.comportc.send"), t("timeline.ifmt.comportc.receive")],
        second: reading,
        onChange: setReading,
      }}
    >
      <div
        className="
          my-4 grid grid-cols-[1fr_10%_1fr_10%_1fr] place-items-center gap-x-1 gap-y-1.5
          text-center text-xs font-bold sm:gap-x-3 sm:text-sm
        "
      >
        <ElectronWindow />
        <FlowArrow reverse={reading} />
        <NativeModule />
        <FlowArrow reverse={reading} />
        <SerialBoard />
        <span className="col-start-1 self-start">Electron</span>
        <span className="col-start-3 self-start">{t("timeline.ifmt.comportc.addon")}</span>
        <span className="col-start-5 self-start">{t("timeline.ifmt.comportc.board")}</span>
      </div>
      <Finding>
        <Trans i18nKey={reading ? "timeline.ifmt.comportc.read" : "timeline.ifmt.comportc.write"} />
      </Finding>
    </ResearchFigure>
  );
}
