"use client";

import { motion } from "framer-motion";
import { ServiceRecommendation } from "@/lib/types";

const gradients = [
  "from-blue-600 via-purple-500 to-pink-500",
  "from-orange-400 via-amber-400 to-yellow-300",
  "from-emerald-500 via-teal-500 to-cyan-500",
];

export default function ResultCard({ recommendation, index }: { recommendation: ServiceRecommendation; index: number }) {
  const circumference = 2 * Math.PI * 22;
  const offset = circumference - (recommendation.fitScore / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.14, ease: "easeOut" }}
      className="rounded-2xl overflow-hidden flex flex-col shadow-lg border hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
      style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)" }}
    >
      {/* Gradient header */}
      <div className={`h-36 w-full bg-gradient-to-br ${gradients[index % gradients.length]} relative overflow-hidden flex items-end p-5`}>
        <div className="absolute top-[-20%] right-[-10%] w-28 h-28 rounded-full bg-white/15 blur-xl" />
        <h3 className="text-xl font-bold text-white z-10 drop-shadow">{recommendation.serviceName}</h3>

        {/* Score ring floating at bottom-right */}
        <div className="absolute bottom-[-18px] right-5 bg-[var(--bg)] rounded-full p-1 shadow-md border border-[var(--border)]">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 48 48">
              <circle cx="24" cy="24" r="22" fill="none" stroke="var(--border)" strokeWidth="3.5" />
              <motion.circle
                cx="24" cy="24" r="22"
                fill="none" stroke="white" strokeWidth="3.5"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 1.4, ease: "easeOut", delay: index * 0.14 + 0.3 }}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[10px] font-black" style={{ color: "var(--fg)" }}>{recommendation.fitScore}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 pt-7 flex flex-col flex-grow">
        <p className="text-[10px] font-bold tracking-widest uppercase mb-2" style={{ color: "var(--fg-muted)" }}>Why it fits</p>
        <p className="text-sm leading-relaxed mb-5 font-medium" style={{ color: "var(--fg-muted)" }}>{recommendation.whyItFits}</p>

        <div className="rounded-xl p-4 border mb-5" style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}>
          <p className="text-[10px] font-bold tracking-widest uppercase mb-1.5" style={{ color: "var(--fg-muted)" }}>Getting Started</p>
          <p className="text-sm font-medium" style={{ color: "var(--fg)" }}>{recommendation.gettingStarted}</p>
        </div>

        <div className="mt-auto pt-4 border-t" style={{ borderColor: "var(--border)" }}>
          <a
            href={`https://aws.amazon.com/${recommendation.serviceId}`}
            target="_blank"
            rel="noopener noreferrer"
            data-hover
            className="text-xs font-bold flex items-center gap-1.5 group transition-opacity hover:opacity-70"
            style={{ color: "var(--fg)" }}
          >
            View AWS Documentation
            <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
