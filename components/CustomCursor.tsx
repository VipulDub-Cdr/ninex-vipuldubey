"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const posRef = useRef({ x: -200, y: -200 });
  const trailRef = useRef({ x: -200, y: -200 });
  const hoverRef = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };



    window.addEventListener("mousemove", onMove);

    // Delegate hover detection
    const handleOver = (e: MouseEvent) => {
      const el = (e.target as Element).closest("a, button, [data-hover]");
      hoverRef.current = !!el;
    };
    window.addEventListener("mouseover", handleOver);

    let rafId: number;
    const animate = () => {
      const { x: mx, y: my } = posRef.current;
      const isHover = hoverRef.current;

      // Snap dot to cursor
      const dotSize = isHover ? 10 : 8;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx - dotSize / 2}px, ${my - dotSize / 2}px)`;
        dotRef.current.style.width = `${dotSize}px`;
        dotRef.current.style.height = `${dotSize}px`;
      }

      // Lerp trail ring
      trailRef.current.x += (mx - trailRef.current.x) * 0.1;
      trailRef.current.y += (my - trailRef.current.y) * 0.1;
      const ringSize = isHover ? 44 : 32;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${trailRef.current.x - ringSize / 2}px, ${trailRef.current.y - ringSize / 2}px)`;
        ringRef.current.style.width = `${ringSize}px`;
        ringRef.current.style.height = `${ringSize}px`;
        ringRef.current.style.opacity = isHover ? "0.7" : "0.35";
      }

      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", handleOver);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Dot — snaps instantly */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[99999] pointer-events-none rounded-full bg-black"
        style={{ width: 8, height: 8, willChange: "transform" }}
      />
      {/* Ring — lags behind */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[99998] pointer-events-none rounded-full border-2 border-black dark:border-black"
        style={{ width: 32, height: 32, opacity: 1, willChange: "transform", transition: "width 0.15s, height 0.15s, opacity 0.15s" }}
      />
    </>
  );
}
