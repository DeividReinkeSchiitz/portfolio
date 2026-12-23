"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useTranslation } from "@/services/i18n";
import NavItem from "../NavItem";
import { MOBILE_MENU_ID } from "./constants";
import type { MobileMenuProps } from "./types";

const MobileMenu = ({ items }: MobileMenuProps) => {
  // Translation
  const { t } = useTranslation();

  // State Hooks
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Callbacks
  const handleToggle = () => setIsOpen((current) => !current);
  const handleClose = () => setIsOpen(false);
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Escape" || !isOpen) return;
    event.preventDefault();
    handleClose();
    toggleRef.current?.focus();
  };

  // Render
  return (
    <div className="sm:hidden" onKeyDown={handleKeyDown}>
      <button
        ref={toggleRef}
        type="button"
        onClick={handleToggle}
        aria-label={isOpen ? t("common.closeMenu") : t("common.openMenu")}
        aria-expanded={isOpen}
        aria-controls={MOBILE_MENU_ID}
        className="flex h-12 w-12 items-center justify-center rounded-lg"
      >
        {isOpen && <X aria-hidden="true" size={24} />}
        {!isOpen && <Menu aria-hidden="true" size={24} />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={MOBILE_MENU_ID}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute left-0 right-0 top-full mt-2 flex flex-col items-center gap-2 rounded-2xl border border-[var(--theme-muted)] bg-[var(--theme-page)] p-4 shadow-md"
          >
            {items.map((item, index) => (
              <NavItem key={item.href} {...item} index={index} onNavigate={handleClose} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileMenu;
