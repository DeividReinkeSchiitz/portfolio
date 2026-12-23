"use client";

import Image from "next/image";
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
        <span className="portfolio-card portfolio-pressable-face flex h-full items-center gap-4 p-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[var(--theme-inset)]">
            {socialMedia.kind === "profile" && (
              <Image src={socialMedia.icon} alt="" width={24} height={24} className="h-6 w-6 object-contain brightness-0" />
            )}
            {socialMedia.kind === "email" && <Mail aria-hidden="true" size={24} />}
          </span>
          <span className="min-w-0">
            <span className="block font-semibold decoration-[var(--theme-detail)] underline-offset-4 group-hover:underline group-focus-visible:underline">{socialMedia.name}</span>
            <span className="mt-1 block break-words text-sm leading-5 text-[var(--theme-card-muted)]">{socialMedia.description}</span>
          </span>
        </span>
      </a>
    ))}
  </motion.div>
);

export default SocialMedias;
