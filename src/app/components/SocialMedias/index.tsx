"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import type { SocialMediasProps } from "./types";

const SocialMedias = ({ className, socialMedias }: SocialMediasProps) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    className={`mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 ${className ?? ""}`}
  >
    {socialMedias.map((socialMedia) => (
      <a
        key={socialMedia.name}
        href={socialMedia.link}
        className="portfolio-pressable group min-w-0"
      >
        <span className="portfolio-pressable-face portfolio-secondary-face flex h-full items-center gap-4 p-4">
          <span
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[color-mix(in_srgb,currentColor_12%,transparent)] text-[var(--theme-page-accent)]"
          >
            {socialMedia.kind === "profile" ? (
              <span
                className="portfolio-illustration size-6"
                style={{ maskImage: `url("${socialMedia.icon}")` }}
              />
            ) : (
              <Mail size={24} />
            )}
          </span>
          <span className="min-w-0">
            <span className="block font-semibold decoration-[var(--theme-page-accent)] underline-offset-4 group-hover:underline group-focus-visible:underline">{socialMedia.name}</span>
            <span className="mt-1 block break-words text-sm leading-5 text-[var(--theme-muted)]">{socialMedia.description}</span>
          </span>
        </span>
      </a>
    ))}
  </motion.div>
);

export default SocialMedias;
