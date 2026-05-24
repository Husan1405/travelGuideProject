"use client";

import { useEffect, useRef } from "react";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/gsap";
import { MagneticButton } from "./MagneticButton";

const TITLE = "TERRA INCOGNITA";

function splitLetters(text: string) {
  return text.split("").map((char, i) => (
    <span
      key={`${char}-${i}`}
      className="letter-mask"
      aria-hidden
      data-letter-index={i}
    >
      <span>{char === " " ? " " : char}</span>
    </span>
  ));
}

export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const tagRef = useRef<HTMLParagraphElement | null>(null);
  const arrowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    registerGsap();

    const ctx = gsap.context(() => {
      const letters = titleRef.current?.querySelectorAll(".letter-mask > span") ?? [];

      const mm = gsap.matchMedia();

      // Анимация появления — всегда играет
      const introTl = gsap.timeline({ delay: 3.6 });
      introTl.to(letters, {
        yPercent: 0,
        duration: 1.1,
        stagger: 0.035,
        ease: "signature",
      });
      if (tagRef.current) {
        introTl.fromTo(
          tagRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "signature" },
          "-=0.6",
        );
      }
      if (arrowRef.current) {
        introTl.fromTo(
          arrowRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.4",
        );
      }

      // Скролл-привязанные эффекты только на десктопе
      mm.add("(min-width: 1024px)", () => {
        if (!mediaRef.current || !rootRef.current) return;
        gsap.fromTo(
          mediaRef.current,
          { scale: 1.2 },
          {
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
        gsap.to(titleRef.current, {
          yPercent: -30,
          opacity: 0.3,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative h-screen w-full overflow-hidden bg-[var(--color-bg-dark)]"
    >
      <div
        ref={mediaRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden
      >
        {/* Mobile: только poster — экономим трафик и заряд */}
        <img
          src="/media/hero/iceland-poster.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover lg:hidden"
        />
        {/* Desktop: 4K-видео ледника с автозапуском без звука */}
        <video
          className="absolute inset-0 hidden h-full w-full object-cover lg:block"
          src="/media/hero/iceland.mp4"
          poster="/media/hero/iceland-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        {/* Затемняющий слой поверх медиа для читаемости заголовка */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(8,10,16,0.35) 0%, rgba(8,10,16,0.75) 70%, rgba(8,10,16,0.95) 100%)",
          }}
        />
      </div>

      <div className="vignette absolute inset-0" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="mb-8 text-xs uppercase tracking-[0.4em] text-white/60 lg:text-sm">
          Гид по местам, где заканчиваются карты
        </p>
        <h1
          ref={titleRef}
          className="font-display h-display-xl text-white"
        >
          {splitLetters(TITLE)}
        </h1>
        <p
          ref={tagRef}
          className="mt-10 max-w-xl text-balance text-base text-white/70 opacity-0 lg:text-lg"
        >
          Исландия. Патагония. Намибия. Три стихии, одна редакция, ноль массового туризма.
        </p>
      </div>

      <div
        ref={arrowRef}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 opacity-0"
      >
        <MagneticButton
          className="glass px-6 py-3 text-xs uppercase tracking-[0.3em] text-white hover:text-[var(--color-gold)]"
          data-cursor-grow
          aria-label="Прокрутить ниже"
        >
          <span className="mr-3">Scroll</span>
          <span aria-hidden>↓</span>
        </MagneticButton>
      </div>
    </section>
  );
}
