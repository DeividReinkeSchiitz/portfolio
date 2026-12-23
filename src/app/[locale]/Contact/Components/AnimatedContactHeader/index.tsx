"use client";

import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import type { AnimatedContactHeaderProps } from "./types";

const AnimatedContactHeader = ({
  locationText,
  title,
  description,
}: AnimatedContactHeaderProps) => {
  // Render
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex w-full max-w-2xl flex-col items-center gap-6 text-center"
    >
      <div className="flex items-center gap-2 rounded-full border border-[var(--theme-muted)] px-4 py-2 text-sm">
        <span
          aria-hidden="true"
          className="portfolio-illustration size-4 shrink-0"
          style={{ maskImage: 'url("/location.svg")' }}
        />
        <span
          className="leading-5 text-[var(--theme-muted)] [&>span]:font-semibold"
          dangerouslySetInnerHTML={{ __html: locationText }}
        />
        <Globe aria-hidden="true" size={16} className="shrink-0" />
      </div>
      <h1 aria-label={title} className="text-4xl leading-tight [font-family:var(--font-righteous)] sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      <p
        className="max-w-xl text-base leading-6 text-[var(--theme-muted)] sm:text-xl sm:leading-8 [&>span]:font-semibold"
        dangerouslySetInnerHTML={{ __html: description }}
      />
    </motion.div>
  );
};

export default AnimatedContactHeader;
