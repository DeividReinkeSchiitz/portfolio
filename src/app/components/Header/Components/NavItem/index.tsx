"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { NavItemProps } from "./types";

const NavItem = ({ href, label, isActive, index, onNavigate }: NavItemProps) => (
  <motion.div
    className="relative"
    initial={{ opacity: 0, y: -8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.3 + index * 0.06 }}
  >
    <Link
      href={href}
      aria-current={isActive && "page"}
      onClick={onNavigate}
      className="relative block rounded-lg px-4 py-2 text-sm leading-5 underline-offset-4 hover:underline aria-[current=page]:font-semibold aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:decoration-[var(--theme-page-accent)]"
    >
      {label}
    </Link>
  </motion.div>
);

export default NavItem;
