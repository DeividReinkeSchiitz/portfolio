"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/services/i18n";
import { getLocalizedPath, normalizeLocale } from "@/services/i18n/utils";
import NavItem from "./Components/NavItem";
import MobileMenu from "./Components/MobileMenu";
import LanguageSelector from "./Components/LanguageSelector";
import ThemeSelector from "./Components/ThemeSelector";
import { NAV_LINKS } from "./constants";
import type { HeaderProps, NavigationItem } from "./types";

const Header = ({ className, style }: HeaderProps) => {
  // Translation
  const { t, i18n } = useTranslation();

  // Navigation
  const currentPath = usePathname();

  // State Hooks
  const [isScrolled, setIsScrolled] = useState(false);

  // Custom Hooks
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => setIsScrolled(latest > 32));

  // Derived/Memoized
  const locale = normalizeLocale(i18n.resolvedLanguage) ?? "pt";
  const items: NavigationItem[] = NAV_LINKS.map((link) => {
    const href = getLocalizedPath(link.href, locale);
    return {
      href,
      label: t(link.labelKey),
      current: currentPath === href ? "page" : currentPath.startsWith(`${href}/`) ? "location" : undefined,
    };
  });

  // Render
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed left-0 top-0 z-50 w-full p-4 ${className ?? ""}`}
      style={style}
    >
      <nav
        aria-label={t("common.navigationLabel")}
        className={`relative mx-auto flex w-full max-w-3xl items-center justify-between gap-2 rounded-2xl border border-[var(--theme-muted)] bg-[var(--theme-page)] px-3 py-2 text-[var(--theme-ink)] transition-shadow sm:gap-4 sm:px-4 ${
          isScrolled ? "shadow-md" : ""
        }`}
      >
        <div className="hidden items-center gap-1 sm:flex">
          {items.map((item, index) => <NavItem key={item.href} {...item} index={index} />)}
        </div>
        <MobileMenu key={currentPath} items={items} />
        <div className="flex items-center gap-2">
          <ThemeSelector />
          <LanguageSelector />
        </div>
      </nav>
    </motion.header>
  );
};

export default Header;
