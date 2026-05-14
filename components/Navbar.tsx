"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/ThemeProvider";

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      const diff = current - lastScrollY.current;

      // Hide when scrolling down past 80px, show when scrolling up
      if (current > 80 && diff > 4) {
        setHidden(true);
      } else if (diff < -4 || current < 80) {
        setHidden(false);
      }

      setScrolled(current > 30);
      lastScrollY.current = current;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isQuiz = pathname === "/quiz" || pathname === "/results";

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.header
          key="navbar"
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed left-0 right-0 z-[200] flex justify-center px-4 pointer-events-none"
          style={{ top: 12 }}
        >
          <nav
            className="pointer-events-auto flex items-center gap-2 md:gap-3 px-3 py-2 rounded-full"
            style={{
              backgroundColor: scrolled
                ? "color-mix(in srgb, var(--bg) 88%, transparent)"
                : "color-mix(in srgb, var(--bg) 70%, transparent)",
              border: "1px solid var(--border)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              boxShadow: scrolled
                ? "0 8px 32px rgba(0,0,0,0.1), 0 1px 0 var(--border)"
                : "0 2px 12px rgba(0,0,0,0.06)",
              transition: "background-color 0.3s, box-shadow 0.3s",
            }}
          >
            {/* ── Logo ── */}
            <Link href="/" data-hover className="flex items-center gap-2 pr-1">
              <span
                className="hidden sm:block text-xs font-bold tracking-tight"
                style={{ color: "var(--fg)" }}
              >
                Quiz AI
              </span>
            </Link>

            {/* ── Divider ── */}
            {!isQuiz && (
              <div
                className="hidden md:block w-px h-4 mx-1"
                style={{ backgroundColor: "var(--border)" }}
              />
            )}

            {/* ── Nav links ── */}
            {!isQuiz && (
              <>
                {["Services", "Solutions", "Pricing"].map((label) => (
                  <Link
                    key={label}
                    href="#"
                    data-hover
                    className="hidden md:block text-[11px] font-semibold px-1 transition-opacity hover:opacity-50"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {label}
                  </Link>
                ))}
              </>
            )}

            {/* ── Divider ── */}
            <div
              className="w-px h-4 mx-1"
              style={{ backgroundColor: "var(--border)" }}
            />

            {/* ── Theme toggle ── */}
            <button
              onClick={toggle}
              data-hover
              aria-label="Toggle theme"
              className="w-8 h-8 rounded-full flex items-center justify-center transition-opacity hover:opacity-50"
              style={{ color: "var(--fg-muted)" }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -15, opacity: 0, scale: 0.85 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 15, opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.18 }}
                >
                  {theme === "light" ? (
                    // Moon
                    <svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  ) : (
                    // Sun
                    <svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                    </svg>
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            {/* ── CTA ── */}
            <Link href={isQuiz ? "/" : "/quiz"} data-hover>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-[11px] font-bold px-4 py-2 rounded-full"
                style={{
                  backgroundColor: "var(--fg)",
                  color: "var(--bg)",
                  transition: "opacity 0.2s",
                }}
              >
                {isQuiz ? "← Home" : "Start Quiz →"}
              </motion.button>
            </Link>
          </nav>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
