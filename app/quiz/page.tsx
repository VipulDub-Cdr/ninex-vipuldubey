"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import QuizCard from "@/components/QuizCard";
import ProgressBar from "@/components/ProgressBar";
import { QuizAnswer, QuestionResponse } from "@/lib/types";

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [questionData, setQuestionData] = useState<QuestionResponse | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchQuestion = async (qNum: number, currentAnswers: QuizAnswer[]) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/next-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: currentAnswers, questionNumber: qNum }),
      });
      if (!res.ok) throw new Error();
      setQuestionData(await res.json());
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestion(1, []);
    sessionStorage.removeItem("quizAnswers");
  }, []);

  const handleNext = () => {
    if (!selectedAnswer || !questionData) return;
    const newAnswers = [...answers, { question: questionData.question, answer: selectedAnswer }];
    setAnswers(newAnswers);
    setSelectedAnswer(null);
    if (currentQuestion >= 10) {
      sessionStorage.setItem("quizAnswers", JSON.stringify(newAnswers));
      router.push("/results");
    } else {
      setCurrentQuestion(q => q + 1);
      fetchQuestion(currentQuestion + 1, newAnswers);
    }
  };

  return (
    <div className="flex flex-col items-center px-4 pt-28 pb-16 min-h-screen" style={{ backgroundColor: "var(--bg)" }}>
      {/* Label */}
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-[14px] font-bold uppercase mb-8"
        style={{ color: "var(--fg-muted)" }}
      >
        AWS AI Advisor
      </motion.p>

      <ProgressBar current={currentQuestion} total={10} />

      <div className="w-full max-w-2xl relative min-h-[360px]">
        {error && (
          <div className="mb-4 p-4 rounded-xl text-sm font-medium text-center border" style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)", color: "var(--fg)" }}>
            {error}
            <button onClick={() => fetchQuestion(currentQuestion, answers)} className="block mx-auto mt-2 underline text-xs" style={{ color: "var(--fg-muted)" }}>Retry</button>
          </div>
        )}

        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-full rounded-2xl p-6 md:p-8 shadow-lg border"
              style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)" }}
            >
              <div className="animate-pulse space-y-6">
                <div className="h-5 rounded-lg w-4/5" style={{ backgroundColor: "var(--border)" }} />
                <div className="h-3 rounded-lg w-2/5" style={{ backgroundColor: "var(--surface)" }} />
                <div className="space-y-3 pt-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-14 rounded-xl w-full" style={{ backgroundColor: "var(--surface)" }} />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : questionData ? (
            <motion.div key={`q-${currentQuestion}`} className="w-full">
              <QuizCard question={questionData.question} options={questionData.options} selected={selectedAnswer} onSelect={setSelectedAnswer} />
              <div className="mt-6 flex items-center justify-between">
                <span className="text-[10px] font-medium" style={{ color: "var(--fg-muted)" }}>
                  {selectedAnswer ? "✓ Answer selected" : "Choose an option to continue"}
                </span>
                <motion.button
                  onClick={handleNext}
                  disabled={!selectedAnswer}
                  whileHover={selectedAnswer ? { scale: 1.04 } : {}}
                  whileTap={selectedAnswer ? { scale: 0.96 } : {}}
                  data-hover
                  className="px-7 py-3 rounded-full font-bold text-xs transition-all flex items-center gap-2"
                  style={{
                    backgroundColor: selectedAnswer ? "var(--fg)" : "var(--border)",
                    color: selectedAnswer ? "var(--bg)" : "var(--fg-muted)",
                    cursor: selectedAnswer ? "none" : "not-allowed",
                  }}
                >
                  {currentQuestion === 10 ? "Get My Results" : "Next"}
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
