"use client";

import { motion } from "framer-motion";
import { PageHeaderProps } from "./types";
import AnimatedTitle from "./AnimatedTitle";
import AnimatedDescription from "./AnimatedDescription";
import FloatingIcons from "./FloatingIcons";
import GlowLine from "./GlowLine";

const PageHeader = ({
  title,
  description,
  icons = [],
}: PageHeaderProps) => {
  // Render
  return (
    <motion.div
      className="mt-32 flex w-full min-w-0 flex-col items-center justify-center overflow-x-clip px-4 text-center sm:mt-40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative mb-10 flex w-full min-w-0 max-w-xl flex-col items-center justify-center text-center">
        {/* Floating icons with spring + continuous bob */}
        <FloatingIcons icons={icons} />

        {/* Title — word-by-word stagger reveal */}
        <div className="flex items-center justify-center w-full">
          <AnimatedTitle html={title} />
        </div>

        {/* Glow divider line */}
        <GlowLine />

        {/* Description — smooth fade-up after title */}
        <AnimatedDescription html={description} />
      </div>
    </motion.div>
  );
};

export default PageHeader;
