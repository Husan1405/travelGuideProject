"use client";

import { useEffect, useRef } from "react";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/gsap";

const STORY = `Мы не верим в чек-листы достопримечательностей. Мы верим в момент, когда вы стоите на чёрном песке Рейнисфьяры и понимаете: всё, что было до — было репетицией. В тишину, в которой слышно собственное дыхание. В дорогу, которая важнее точки назначения. Этот сайт — не агрегатор туров. Это редакция, которая возит вас туда, где земля ещё помнит своё имя.`;

export function Storytelling() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const paraRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    registerGsap();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const words = paraRef.current?.querySelectorAll<HTMLSpanElement>(".story-word") ?? [];

      mm.add("(min-width: 1024px)", () => {
        if (!sectionRef.current) return;
        // scrub-привязка: маппим прогресс скролла секции к индексу слова
        const st = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 30%",
          scrub: 0.8,
          onUpdate: (self) => {
            const litCount = Math.round(self.progress * words.length);
            words.forEach((w, i) => {
              w.classList.toggle("is-lit", i < litCount);
            });
          },
        });
        return () => st.kill();
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.fromTo(
          paraRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
            ease: "signature",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
            onStart: () => {
              words.forEach((w) => w.classList.add("is-lit"));
            },
          },
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[var(--color-bg-dark)] py-32 lg:py-[20vh]"
      id="manifesto"
    >
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-8 text-xs uppercase tracking-[0.4em] text-white/50">
          03 — Манифест
        </p>
        <p
          ref={paraRef}
          className="font-display text-balance text-[clamp(1.5rem,3vw+0.5rem,3rem)] leading-[1.25] tracking-tight"
        >
          {STORY.split(/(\s+)/).map((token, i) =>
            /^\s+$/.test(token) ? (
              <span key={i}>{token}</span>
            ) : (
              <span key={i} className="story-word">
                {token}
              </span>
            ),
          )}
        </p>
      </div>
    </section>
  );
}
