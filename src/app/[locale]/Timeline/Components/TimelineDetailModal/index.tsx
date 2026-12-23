"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { createPortal } from "react-dom";
import SquaresBack from "@/app/components/SquaresBack";
import { TimelineEvent } from "../../types";
import { getTypeColors } from "../../utils";
import HeroSection from "./Components/HeroSection";
import DetailsContent from "./Components/DetailsContent";
import { overlayVariants, contentVariants, itemVariants } from "./constants";
import { useTranslation } from "@/services/i18n";

interface TimelineDetailModalProps {
  event: TimelineEvent | null;
  isOpen: boolean;
  onClose: () => void;
}

const TimelineDetailModal = ({
  event,
  isOpen,
  onClose,
}: TimelineDetailModalProps) => {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Derived/Memoized
  const colors = event ? getTypeColors(event.type) : null;
  const hasDetails = !!(
    event?.details?.fullDescription ||
    event?.details?.responsibilities?.length ||
    event?.details?.achievements?.length ||
    event?.details?.links?.length
  );

  // Effects
  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isOpen, onClose]);

  // Render
  if (!event || !colors || typeof window === "undefined") return null;

  return createPortal(
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[100] flex flex-col bg-[var(--theme-page)] text-[var(--theme-ink)]"
          role="dialog"
          aria-modal="true"
          aria-label={`${event.title} · ${event.company}`}
        >
          <SquaresBack />
          <div className="border-b border-[var(--theme-muted)] bg-[var(--theme-page)]">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
              <span className="min-w-0 break-words text-sm font-semibold leading-5">
                {event.title}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={t("timeline.labels.closeDetails")}
                className="portfolio-control inline-flex min-h-12 shrink-0 items-center gap-2 px-4 text-sm font-semibold"
              >
                ESC
                <X aria-hidden="true" size={16} />
              </button>
            </div>
          </div>

          {/* Scrollable content */}
          <div className="relative flex-1 overflow-y-auto overscroll-contain [overflow-wrap:anywhere]">
            <motion.div
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-16"
            >
              {/* Back button */}
              <motion.div variants={itemVariants} className="mb-8">
                <button
                  onClick={onClose}
                  className="portfolio-control group flex min-h-12 items-center gap-2 px-4 py-2"
                >
                  <ArrowLeft aria-hidden="true" size={20} className="shrink-0 transition-transform group-hover:-translate-x-1" />
                  <span className="text-sm">
                    {t("timeline.labels.backToTimeline")}
                  </span>
                </button>
              </motion.div>

              {/* Content */}
              <motion.div variants={itemVariants}>
                <HeroSection event={event} colors={colors} />
              </motion.div>

              {hasDetails && (
                <motion.div variants={itemVariants}>
                  <DetailsContent event={event} colors={colors} />
                </motion.div>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default TimelineDetailModal;
