import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Trophy } from "lucide-react";
import ImageWithSkeleton from "@/app/components/ImageWithSkeleton";
import Link from "next/link";
import Text from "@/app/components/Text";
import { TimelineEvent, TypeColors } from "../../../types";
import { useTranslation } from "@/services/i18n";

interface DetailsContentProps {
  event: TimelineEvent;
  colors: TypeColors;
}

const DetailsContent = ({ event, colors }: DetailsContentProps) => {
  // Translation
  const { t } = useTranslation();

  // Render
  if (!event.details) return null;

  return (
    <div className="space-y-10 px-4 pt-8 sm:px-8 md:p-12">
      {/* Full Description */}
      {event.details.fullDescription && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="mb-4 flex items-center gap-3 text-xl font-bold">
            <span
              className="w-1 h-6 rounded-full"
              style={{ backgroundColor: colors.solid }}
            />
            {t("timeline.labels.overview")}
          </h2>
          <p className="text-base leading-relaxed text-[var(--theme-muted)]">
            {event.details.fullDescription}
          </p>
        </motion.section>
      )}

      {/* Two Column Layout for Responsibilities & Achievements */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Responsibilities */}
        {event.details.responsibilities &&
          event.details.responsibilities.length > 0 && (
            <motion.section
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65 }}
            >
              <h2 className="mb-4 flex items-center gap-3 text-xl font-bold">
                <span
                  className="w-1 h-6 rounded-full"
                  style={{ backgroundColor: colors.solid }}
                />
                {t("timeline.labels.responsibilities")}
              </h2>
              <ul className="space-y-3">
                {event.details.responsibilities.map((item, idx) => (
                  <motion.li
                    key={idx}
                    className="flex items-start gap-3 group"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + idx * 0.05 }}
                  >
                    <span
                      className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0 
                      group-hover:scale-125 transition-transform"
                      style={{ backgroundColor: colors.solid }}
                    />
                    <Text className="!text-sm leading-relaxed text-[var(--theme-muted)]">
                      {item}
                    </Text>
                  </motion.li>
                ))}
              </ul>
            </motion.section>
          )}

        {/* Achievements */}
        {event.details.achievements &&
          event.details.achievements.length > 0 && (
            <motion.section
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
            >
              <h2 className="mb-4 flex items-center gap-3 text-xl font-bold">
                <span
                  className="w-1 h-6 rounded-full"
                  style={{ backgroundColor: colors.solid }}
                />
                {t("timeline.labels.achievements")}
              </h2>
              <ul className="space-y-3">
                {event.details.achievements.map((item, idx) => (
                  <motion.li
                    key={idx}
                    className="flex items-start gap-3 rounded-lg bg-[var(--theme-card)] p-3 text-[var(--theme-card-ink)]"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.75 + idx * 0.05 }}
                  >
                    <Trophy aria-hidden="true" size={20} className="shrink-0" />
                    <Text className="!text-sm leading-relaxed">
                      {item}
                    </Text>
                  </motion.li>
                ))}
              </ul>
            </motion.section>
          )}
      </div>
      {event.image && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            type: "spring",
            stiffness: 300,
            damping: 30,
          }}
          className="portfolio-card relative mt-6 overflow-hidden"
        >
          <div className="relative w-full aspect-video md:aspect-[16/9]">
            <ImageWithSkeleton
              src={event.image}
              alt={t("timeline.labels.teamImage", { company: event.company })}
              fill
              className="object-cover"
              preload={true}
              quality={90}
            />
          </div>
        </motion.div>
      )}

      {/* Links */}
      {event.details.links && event.details.links.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="relative"
        >
          <h2 className="mb-6 flex items-center gap-3 text-xl font-bold">
            <span
              className="w-1.5 h-7 rounded-full shadow-lg"
              style={{
                backgroundColor: colors.solid,
                boxShadow: `0 0 20px ${colors.solid}40`,
              }}
            />
            {t("timeline.labels.relatedLinks")}
          </h2>

          <div className="flex flex-wrap gap-4">
            {event.details.links.map((link, idx) => {
              const isInternal = link.linkType === "internal";
              const LinkWrapper = isInternal ? Link : "a";
              const linkProps = isInternal
                ? { href: link.url }
                : {
                    href: link.url,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": t("timeline.labels.externalLink", {
                      label: link.label,
                    }),
                  };

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    delay: 0.85 + idx * 0.1,
                    type: "spring",
                    stiffness: 400,
                    damping: 25,
                  }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <LinkWrapper
                    {...linkProps}
                    className="portfolio-control flex min-h-12 items-center gap-3 px-4 py-3 font-semibold"
                  >
                    <span>{link.label}</span>
                    {isInternal && <ArrowRight aria-hidden="true" size={16} className="shrink-0" />}
                    {!isInternal && <ExternalLink aria-hidden="true" size={16} className="shrink-0" />}
                  </LinkWrapper>
                </motion.div>
              );
            })}
          </div>
        </motion.section>
      )}
    </div>
  );
};

export default DetailsContent;
