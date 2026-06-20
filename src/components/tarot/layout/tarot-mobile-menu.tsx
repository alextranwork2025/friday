"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TarotButton } from "../shared/tarot-button";

interface LinkItem {
  label: string;
  href: string;
}

interface TarotMobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: LinkItem[];
  pathname: string;
}

export function TarotMobileMenu({
  isOpen,
  onClose,
  navLinks,
  pathname,
}: TarotMobileMenuProps) {
  // Prevent body scroll when menu is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          />

          {/* Drawer Menu Content */}
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
            className="fixed top-20 left-0 right-0 z-45 bg-tarot-surface border-b border-tarot-border p-6 shadow-2xl flex flex-col gap-6 lg:hidden"
          >
            {/* Nav List */}
            <nav className="flex flex-col gap-4">
              {navLinks.map((link, index) => {
                const isActive =
                  link.href === "/tarot"
                    ? pathname === "/tarot"
                    : pathname.startsWith(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className={cn(
                        "text-sm font-semibold tracking-widest uppercase block py-2.5 transition-colors border-b border-tarot-border/20",
                        isActive ? "text-tarot-gold font-bold" : "text-tarot-text-muted"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Mobile Call-To-Action */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.05 }}
              className="mt-2"
            >
              <Link href="/tarot/dat-lich" onClick={onClose}>
                <TarotButton variant="gold" fullWidth>
                  Đặt Lịch Trải Bài
                </TarotButton>
              </Link>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
