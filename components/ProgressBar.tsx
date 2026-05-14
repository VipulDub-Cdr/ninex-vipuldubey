"use client";

import { motion } from "framer-motion";

export default function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = (current / total) * 100;
  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase" style={{ color: "var(--fg-muted)" }}>
          Question {current} / {total}
        </span>
        <span className="text-[10px] font-black" style={{ color: "var(--fg)" }}>
          {Math.round(pct)}%
        </span>
      </div>
      <div className="h-[2px] w-full rounded-full" style={{ backgroundColor: "var(--border)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: "var(--fg)" }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
