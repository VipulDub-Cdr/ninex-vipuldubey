"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Marquee from "@/components/Marquee";

// ── Typing Effect ─────────────────────────────────────────────────────────────
function useTypingEffect(phrases: string[], speed = 65, pause = 2000) {
  const [display, setDisplay] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting) {
      if (charIdx < current.length) {
        t = setTimeout(() => { setDisplay(current.slice(0, charIdx + 1)); setCharIdx(c => c + 1); }, speed);
      } else {
        t = setTimeout(() => setDeleting(true), pause);
      }
    } else {
      if (charIdx > 0) {
        t = setTimeout(() => { setDisplay(current.slice(0, charIdx - 1)); setCharIdx(c => c - 1); }, speed / 2);
      } else {
        setDeleting(false);
        setPhraseIdx(i => (i + 1) % phrases.length);
      }
    }
    return () => clearTimeout(t);
  }, [charIdx, deleting, phraseIdx, phrases, speed, pause]);

  return display;
}

// Removed ParallaxY as it is currently unused

// ── Scroll-triggered fade-in ──────────────────────────────────────────────────
function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Stats ─────────────────────────────────────────────────────────────────────
const stats = [
  { value: "200+", label: "AWS Services" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "190+", label: "Countries" },
  { value: "20 yrs", label: "Innovation" },
];

// ── News Card ─────────────────────────────────────────────────────────────────
function NewsCard({ tag, title, desc, gradient, decorative, delay = 0 }: {
  tag: string; title: string; desc: string;
  gradient: string; decorative?: React.ReactNode; delay?: number;
}) {
  return (
    <FadeIn delay={delay}>
      <div className="rounded-2xl overflow-hidden flex flex-col border border-[var(--border)] bg-[var(--surface)] hover:shadow-xl transition-all duration-500 group" style={{ height: 380 }}>
        <div className={`h-48 w-full ${gradient} p-4 relative overflow-hidden shrink-0`}>
          <span className="bg-white/80 backdrop-blur-sm text-xs font-bold px-2 py-1 rounded text-slate-800 z-10 relative">{tag}</span>
          {decorative}
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="font-bold text-[var(--fg)] mb-2 leading-tight group-hover:opacity-70 transition-opacity">{title}</h3>
          <p className="text-xs text-[var(--fg-muted)] mb-4">{desc}</p>
          <div className="mt-auto">
            <motion.svg whileHover={{ x: 4 }} className="w-5 h-5 text-[var(--fg-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </motion.svg>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pageRef });

  // Parallax on hero elements
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -70]);
  const heroOp = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const cube1Y = useTransform(scrollYProgress, [0, 0.3], [0, -110]);
  const cube2Y = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
  const sphereY = useTransform(scrollYProgress, [0, 0.3], [0, 35]);


  const typingText = useTypingEffect(["security requirements", "cloud architecture", "AWS services", "infrastructure needs"]);

  return (
    <div ref={pageRef} className="relative overflow-x-hidden">

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-white">
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center">
          {/* Left */}
          <motion.div style={{ y: heroY, opacity: heroOp }} className="w-full md:w-1/2 py-24 md:py-0 z-10">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--fg)] mb-5 leading-[1.15] tracking-tight">
                Meet your unique<br />
                <span className="typing-cursor">{typingText}</span>
              </h1>
              <p className="text-base md:text-lg text-[var(--fg-muted)] mb-10 max-w-lg leading-relaxed">
                AWS is designed for security, protecting even the most sensitive workloads—including government, financial services, and healthcare. Answer 10 questions to discover your ideal stack.
              </p>
              <Link href="/quiz" data-hover>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="bg-[var(--fg)] text-[var(--bg)] font-bold text-sm px-8 py-4 rounded-full shadow-lg transition-opacity hover:opacity-90"
                >
                  Start with AWS AI
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right — 3D blocks with parallax */}
          <div className="w-full md:w-1/2 h-[480px] relative hidden md:block">
            <motion.div style={{ y: cube1Y }} className="absolute top-[8%] right-[28%] w-40 h-40">
              <div className="w-full h-full bg-gradient-to-tr from-yellow-400 via-orange-400 to-pink-500 shadow-2xl -rotate-6 skew-x-6" />
            </motion.div>
            <motion.div style={{ y: cube2Y }} className="absolute bottom-[22%] right-[38%] w-56 h-40">
              <div className="w-full h-full bg-gradient-to-br from-amber-300 via-orange-300 to-teal-400 shadow-2xl" />
            </motion.div>
            <motion.div style={{ y: sphereY }} className="absolute bottom-[-4%] right-[8%] w-60 h-32 rounded-t-full overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-purple-300 via-blue-400 to-cyan-300 shadow-2xl" />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[var(--fg-muted)] text-[10px] tracking-[0.2em] uppercase font-bold"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span>Scroll</span>
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </section>

      {/* ── MARQUEE ───────────────────────────────────────── */}
      <Marquee />

      {/* ── STATS ─────────────────────────────────────────── */}
      <section className="py-16 border-y border-[var(--border)] bg-[var(--bg)]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((s, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-[var(--fg)] mb-1">{s.value}</div>
                <div className="text-xs text-[var(--fg-muted)] font-semibold tracking-widest uppercase">{s.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── WHAT'S NEW ────────────────────────────────────── */}
      <section className="py-20 bg-[var(--bg)]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <FadeIn className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--fg)] mb-3">What&apos;s new</h2>
            <p className="text-[var(--fg-muted)] text-sm font-medium">Catch up on the most talked-about launches, updates, and success stories across AWS.</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <NewsCard tag="Case study" title="Fortinet cut AI inference costs 85x with Amazon Nova" desc="Fortinet used Amazon Nova Micro to shrink costs, reduce latency, and support 800,000+ customers." gradient="bg-gradient-to-br from-blue-700 via-blue-500 to-pink-400" decorative={<div className="absolute bottom-4 left-6 w-3/4 h-20 bg-white/20 backdrop-blur-md rounded-t-lg border-t border-l border-white/30" />} delay={0} />
            <NewsCard tag="Amazon Quick" title="Your AI assistant that actually gets your work" desc="Amazon Quick connects to your company data and meets you where you work. No more switching between disconnected tools." gradient="bg-gradient-to-br from-pink-300 via-orange-200 to-blue-300" delay={0.1} />
            <NewsCard tag="AI" title="Artificial Intelligence: Your path to production" desc="How to accelerate your AI implementation confidently, with expert guidance from AWS." gradient="bg-gradient-to-br from-[#2a1b38] to-[#4a2b38]" decorative={<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-pink-400/50 shadow-[0_0_20px_rgba(236,72,153,0.4)]" />} delay={0.2} />
          </div>
        </div>
      </section>

      {/* ── INNOVATION ────────────────────────────────────── */}
      <section className="py-24 bg-[var(--bg-2)]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-16 items-center">
          {/* <ParallaxY range={[40, -30]}> */}
          <h2 className="text-3xl md:text-5xl font-bold text-[var(--fg)] leading-tight max-w-md">
            From startups to enterprises—AWS powers innovation for 20 years
          </h2>
          {/* </ParallaxY> */}
          {/* <ParallaxY range={[60, -40]}> */}
          <div className="flex flex-col gap-7">
            {[
              { icon: "●", text: "10× faster deployments with CI/CD pipelines" },
              { icon: "●", text: "Enterprise-grade security, out of the box" },
              { icon: "●", text: "Global low-latency delivery across 190+ countries" },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div className="flex items-start gap-4 max-w-sm">
                  <span className="text-2xl">{item.icon}</span>
                  <p className="text-[var(--fg-muted)] h-full w-full font-medium leading-relaxed text-sm flex justify-start items-center">{item.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          {/* </ParallaxY> */}
        </div>
      </section>

      {/* ── DARK CTA ──────────────────────────────────────── */}
      <section className="py-28 bg-black relative overflow-hidden">

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[30%] w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-[-20%] right-[20%] w-72 h-72 rounded-full bg-white/5 blur-2xl" />
        </div>
        <div className="max-w-[720px] mx-auto px-6 text-center relative z-10">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-black text-[var(--bg)] mb-6 tracking-tight leading-tight">
              Find your perfect AWS stack in 10 questions.
            </h2>
            <p className="text-white/40 text-base md:text-lg mb-10 font-medium">
              Powered by Groq AI + LLaMA 3.3 — personalized architecture recommendations, instantly.
            </p>
            <Link href="/quiz" data-hover>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[var(--bg)] text-[var(--fg)] font-black text-base px-10 py-5 rounded-full shadow-2xl hover:opacity-90 transition-opacity"
              >
                Start with AWS AI →
              </motion.button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
