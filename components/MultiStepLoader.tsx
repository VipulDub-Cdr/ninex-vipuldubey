"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const defaultSteps = [
  "Analyzing your answers...",
  "Evaluating AWS services...",
  "Designing your architecture...",
  "Finalizing recommendations..."
];

export default function MultiStepLoader({ steps = defaultSteps }: { steps?: string[] }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1500); // Change step every 1.5 seconds

    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 w-full min-h-[300px]">
      <div className="relative w-20 h-20 mb-8">
        {/* Animated Rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, ease: "linear", repeat: Infinity }}
          className="absolute inset-0 rounded-full border-4 border-slate-100 border-t-blue-500 border-r-purple-500"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 3, ease: "linear", repeat: Infinity }}
          className="absolute inset-2 rounded-full border-4 border-slate-100 border-b-cyan-400 border-l-pink-500"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-8 h-8 text-[#0f1b2a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      </div>
      
      <div className="h-8 relative w-full flex justify-center items-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentStep}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 absolute"
          >
            {steps[currentStep]}
          </motion.p>
        </AnimatePresence>
      </div>
      
      {/* Small progress dots */}
      <div className="flex space-x-2 mt-6">
        {steps.map((_, i) => (
          <motion.div
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === currentStep ? "w-6 bg-purple-500" : "w-2 bg-slate-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
