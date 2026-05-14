"use client";

import { motion } from "framer-motion";

type QuizCardProps = {
  question: string;
  options: string[];
  selected: string | null;
  onSelect: (opt: string) => void;
};

export default function QuizCard({ question, options, selected, onSelect }: QuizCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="w-full max-w-2xl mx-auto rounded-2xl p-6 md:p-8 shadow-lg border"
      style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)" }}
    >
      <h2 className="text-lg md:text-xl font-bold mb-7 leading-snug" style={{ color: "var(--fg)" }}>
        {question}
      </h2>

      <div className="space-y-3">
        {options.map((option, i) => {
          const isSelected = selected === option;
          return (
            <button
              key={i}
              onClick={() => onSelect(option)}
              data-hover
              className="w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-4 group"
              style={{
                backgroundColor: isSelected ? "var(--fg)" : "var(--surface)",
                borderColor: isSelected ? "var(--fg)" : "var(--border)",
                color: isSelected ? "var(--bg)" : "var(--fg-muted)",
              }}
            >
              {/* Radio */}
              <div
                className="w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center transition-colors"
                style={{ borderColor: isSelected ? "var(--bg)" : "var(--border)" }}
              >
                {isSelected && (
                  <motion.div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: "var(--bg)" }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  />
                )}
              </div>
              <span className="text-sm md:text-base font-medium">{option}</span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
