"use client";

import { useEffect, useRef } from "react";
import { useIsDesktop, useReducedMotion } from "@/hooks/useMatchMedia";

export function CustomCursor() {
  const isDesktop = useIsDesktop();
  const reduced = useReducedMotion();
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isDesktop || reduced || typeof window === "undefined") return;

    const dot = dotRef.current;
    if (!dot) return;

    document.documentElement.classList.add("has-custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;
    let scale = 1;
    let curScale = 1;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("a, button, [data-cursor-grow], input, textarea")) {
        scale = 7.5;
      } else {
        scale = 1;
      }
    };

    const tick = () => {
      // Магия инертности: текущее значение тянется к курсору с коэффициентом 0.18
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      curScale += (scale - curScale) * 0.18;
      dot.style.transform = `translate3d(${curX - 4}px, ${curY - 4}px, 0) scale(${curScale})`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [isDesktop, reduced]);

  if (!isDesktop || reduced) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-white"
      style={{
        mixBlendMode: "difference",
        willChange: "transform",
        transform: "translate3d(-100px, -100px, 0)",
      }}
    />
  );
}
