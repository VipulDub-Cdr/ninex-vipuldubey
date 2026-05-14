"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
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
