"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { FloatingIconsProps } from "./types";

/**
 * Renders each icon with a staggered pop-in animation
 * followed by a continuous gentle floating (bob) effect.
 * Each icon has a slightly different timing to feel organic.
 */
const FloatingIcons = ({ icons }: FloatingIconsProps) => {
  const reduceMotion = useReducedMotion();

  // Render
  if (icons.length === 0) return null;

  return (
    <>
      {icons.map(({ src, className }, index) => (
        <motion.div
          key={src}
          aria-hidden="true"
          className={`pointer-events-none ${className}`}
          initial={{ opacity: 0, scale: 0, rotate: -15 }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
          }}
          transition={reduceMotion ? { duration: 0 } : {
            type: "spring",
            stiffness: 260,
            damping: 18,
            delay: 0.7 + index * 0.15,
          }}
        >
          <motion.div
            className="portfolio-illustration h-full w-full"
            style={{ maskImage: `url("${src}")` }}
            animate={reduceMotion ? undefined : {
              y: [0, -6, 0],
              rotate: [0, index % 2 === 0 ? 3 : -3, 0],
            }}
            transition={{
              duration: 3 + index * 0.5,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        </motion.div>
      ))}
    </>
  );
};

export default FloatingIcons;
