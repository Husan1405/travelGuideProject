"use client";

import { useEffect, useRef, useState } from "react";
import { registerGsap, gsap } from "@/lib/gsap";

type Props = {
  onComplete?: () => void;
};

export function Preloader({ onComplete }: Props) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const exploreRef = useRef<HTMLSpanElement | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    registerGsap();

    const counter = counterRef.current;
    const explore = exploreRef.current;
    const top = topRef.current;
    const bottom = bottomRef.current;
    if (!counter || !explore || !top || !bottom) return;

    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      const tl = gsap.timeline({
        defaults: { ease: "signature" },
        onComplete: () => {
          setDone(true);
          onComplete?.();
        },
      });

      tl.to(obj, {
        val: 100,
        duration: 2.4,
        ease: "power2.inOut",
        onUpdate: () => {
          counter.textContent = String(Math.floor(obj.val)).padStart(2, "0");
        },
      })
        .to(counter, { opacity: 0, y: -20, duration: 0.4 }, "+=0.1")
        .fromTo(
          explore,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5 },
          "<+0.15",
        )
        .to(explore, { opacity: 0, duration: 0.4, delay: 0.6 })
        .to(
          top,
          { yPercent: -100, duration: 1.0, ease: "curtain" },
          "<+0.1",
        )
        .to(
          bottom,
          { yPercent: 100, duration: 1.0, ease: "curtain" },
          "<",
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[120] pointer-events-none"
      aria-hidden
    >
      <div
        ref={topRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[var(--color-bg-dark)] will-change-transform"
      />
      <div
        ref={bottomRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[var(--color-bg-dark)] will-change-transform"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative font-display text-white">
          <span
            ref={counterRef}
            className="block text-[clamp(4rem,12vw,9rem)] leading-none tabular-nums tracking-tight"
          >
            00
          </span>
          <span
            ref={exploreRef}
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-[clamp(2.5rem,8vw,6rem)] tracking-[0.3em] uppercase opacity-0"
            style={{ color: "var(--color-gold)" }}
          >
            Explore
          </span>
        </div>
      </div>
    </div>
  );
}
