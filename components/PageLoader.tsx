"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"counting" | "expanding" | "done">("counting");

  useEffect(() => {
    const steps = [
      { to: 20, ms: 250 },
      { to: 45, ms: 400 },
      { to: 70, ms: 500 },
      { to: 90, ms: 350 },
      { to: 100, ms: 300 },
    ];

    let current = 0;
    let stepIdx = 0;

    const runStep = () => {
      if (stepIdx >= steps.length) {
        setTimeout(() => setPhase("expanding"), 200);
        setTimeout(() => setPhase("done"), 1000);
        return;
      }
      const { to, ms } = steps[stepIdx];
      const ticks = 16;
      const inc = (to - current) / ticks;
      const interval = ms / ticks;
      let tick = 0;

      const t = setInterval(() => {
        tick++;
        current += inc;
        setProgress(Math.min(Math.round(current), 100));
        if (tick >= ticks) {
          clearInterval(t);
          stepIdx++;
          runStep();
        }
      }, interval);
    };

    runStep();
  }, []);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: "var(--bg)" }}
          exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.1 } }}
        >
          {/* Expanding circle reveal — fills with the page bg going out */}
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{ backgroundColor: "black" }}
            initial={{ width: 0, height: 0 }}
            animate={
              phase === "expanding"
                ? { width: "350vmax", height: "350vmax" }
                : { width: 0, height: 0 }
            }
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Counter & bar */}
          <motion.div
            className="relative z-10 flex flex-col items-center select-none"
            animate={{ opacity: phase === "expanding" ? 0 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="text-[9rem] md:text-[13rem] font-black tabular-nums tracking-tighter leading-none"
              style={{ color: "var(--fg)" }}
            >
              {progress}
            </div>
            <div
              className="text-[10px] font-bold mt-1 tracking-[0.3em] uppercase"
              style={{ color: "var(--fg-muted)" }}
            >
              Loading
            </div>
            <div
              className="mt-6 w-48 h-[2px] rounded-full overflow-hidden"
              style={{ backgroundColor: "var(--border)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: "var(--fg)" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.08, ease: "linear" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
