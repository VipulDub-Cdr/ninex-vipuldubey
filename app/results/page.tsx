"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import ResultCard from "@/components/ResultCard";
import { QuizAnswer, RecommendationResponse } from "@/lib/types";

export default function ResultsPage() {
  const router = useRouter();
  const [data, setData] = useState<RecommendationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("quizAnswers");
    if (!raw) { router.push("/"); return; }
    const answers: QuizAnswer[] = JSON.parse(raw);

    (async () => {
      try {
        const res = await fetch("/api/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers }),
        });
        if (!res.ok) throw new Error();
        setData(await res.json());
      } catch {
        setError("Something went wrong. Please try again.");
      } finally {
        setIsLoading(false);
      }
    })();
  }, [router]);

  return (
    <div className="min-h-screen pb-24 pt-28" style={{ backgroundColor: "var(--bg)" }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* ── Skeleton ──────────────────────────────── */}
        {isLoading && (
          <div className="animate-pulse">
            <div className="flex flex-col items-center mb-14 gap-4">
              <div className="h-6 w-36 rounded-full" style={{ backgroundColor: "var(--border)" }} />
              <div className="h-10 w-3/4 rounded-xl" style={{ backgroundColor: "var(--surface)" }} />
              <div className="h-5 w-1/2 rounded-lg" style={{ backgroundColor: "var(--surface)" }} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="rounded-2xl overflow-hidden border" style={{ height: 400, backgroundColor: "var(--surface)", borderColor: "var(--border)" }}>
                  <div className="h-36 w-full" style={{ backgroundColor: "var(--border)" }} />
                  <div className="p-5 space-y-3 pt-8">
                    <div className="h-4 w-3/4 rounded" style={{ backgroundColor: "var(--border)" }} />
                    <div className="h-3 w-full rounded" style={{ backgroundColor: "var(--border)" }} />
                    <div className="h-3 w-5/6 rounded" style={{ backgroundColor: "var(--border)" }} />
                    <div className="h-20 w-full rounded-xl mt-4" style={{ backgroundColor: "var(--border)" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Error ──────────────────────────────────── */}
        {error && !isLoading && (
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="rounded-2xl p-10 border shadow-xl max-w-sm w-full text-center" style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)" }}>
              <p className="font-semibold mb-6" style={{ color: "var(--fg)" }}>{error}</p>
              <button
                onClick={() => router.push("/")}
                data-hover
                className="w-full py-3 rounded-full font-bold text-sm"
                style={{ backgroundColor: "var(--fg)", color: "var(--bg)" }}
              >
                Start Over
              </button>
            </div>
          </div>
        )}

        {/* ── Results ────────────────────────────────── */}
        {!isLoading && !error && data && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="text-center mb-14"
            >
              {/* <span
                // className="inline-block px-4 py-1.5 rounded-full border text-[10px] font uppercase mb-5"
                style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)", color: "var(--fg-muted)" }}
              >
                {data.persona}
              </span> */}
              <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-5" style={{ color: "var(--fg)" }}>
                Your Custom AWS Architecture
              </h1>
              <p className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-medium" style={{ color: "var(--fg-muted)" }}>
                {data.summary}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
              {data.recommendations.map((rec, i) => (
                <ResultCard key={rec.serviceId} recommendation={rec} index={i} />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
              className="text-center"
            >
              <button
                onClick={() => { sessionStorage.removeItem("quizAnswers"); router.push("/quiz"); }}
                data-hover
                className="border-2 px-8 py-4 rounded-full font-bold text-sm transition-all duration-200"
                style={{ borderColor: "var(--border)", color: "var(--fg-muted)", backgroundColor: "transparent" }}
                onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = "var(--fg)"; (e.target as HTMLElement).style.color = "var(--fg)"; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = "var(--border)"; (e.target as HTMLElement).style.color = "var(--fg-muted)"; }}
              >
                Retake Quiz
              </button>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
