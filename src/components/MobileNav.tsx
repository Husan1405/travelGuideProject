"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useIsDesktop } from "@/hooks/useMatchMedia";

const NAV = [
  { label: "Горизонты", href: "#horizon" },
  { label: "Манифест", href: "#manifesto" },
  { label: "Маршруты", href: "#routes" },
  { label: "Контакты", href: "#footer" },
];

export function MobileNav() {
  const isDesktop = useIsDesktop();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (isDesktop) {
    return (
      <nav
        className="fixed left-1/2 top-6 z-[80] hidden -translate-x-1/2 lg:block"
        aria-label="Основная навигация"
      >
        <ul className="glass flex items-center gap-1 rounded-full px-2 py-2 text-xs uppercase tracking-[0.3em]">
          <li className="px-4 py-2 text-[var(--color-gold)]">Terra Incognita</li>
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block rounded-full px-4 py-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                data-cursor-grow
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="glass fixed right-4 top-4 z-[110] flex h-12 w-12 items-center justify-center rounded-full text-white lg:hidden"
        aria-label={open ? "Закрыть меню" : "Открыть меню"}
        aria-expanded={open}
      >
        <span className="relative block h-3 w-5">
          <span
            className="absolute left-0 top-0 h-px w-full bg-white transition-transform duration-300"
            style={{
              transform: open ? "translateY(6px) rotate(45deg)" : "none",
            }}
          />
          <span
            className="absolute bottom-0 left-0 h-px w-full bg-white transition-transform duration-300"
            style={{
              transform: open ? "translateY(-6px) rotate(-45deg)" : "none",
            }}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[105] bg-[var(--color-bg-dark)]/95 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex h-full flex-col justify-center px-8">
              <ul className="space-y-6">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.1 + i * 0.06,
                      duration: 0.5,
                      ease: [0.25, 1, 0.5, 1],
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="font-display block text-4xl text-white"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <p className="mt-16 text-xs uppercase tracking-[0.3em] text-white/40">
                hello@terraincognita.travel
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
