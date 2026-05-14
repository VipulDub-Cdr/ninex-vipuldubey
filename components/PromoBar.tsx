"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function PromoBar() {
  const [visible, setVisible] = useState(true);
  const pathname = usePathname();

  // Hide on quiz and results pages
  if (pathname === "/quiz" || pathname === "/results") return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-black text-white text-xs font-semibold overflow-hidden z-[100] relative"
        >
          <div className="max-w-[1200px] mx-auto px-4 py-2.5 flex items-center justify-center relative">
            <span className="tracking-wide text-center text-white">
              &nbsp; <span className="font-black text-white">New:</span> Get personalized AWS recommendations in under 2 minutes — powered by Groq AI.
              <Link href="/quiz" className="ml-2 underline underline-offset-2 text-white/70 hover:text-black transition-colors" data-hover>
                Start now →
              </Link>
            </span>
            <button
              onClick={() => setVisible(false)}
              data-hover
              className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40 hover:text-black transition-colors text-base leading-none"
              aria-label="Dismiss"
            >
              ×
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

