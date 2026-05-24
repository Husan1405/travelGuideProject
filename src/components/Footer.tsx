"use client";

import { useEffect, useRef, useState } from "react";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/gsap";
import { MagneticButton } from "./MagneticButton";

const SOCIALS = [
  { label: "Telegram", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Email", href: "mailto:hello@terraincognita.travel" },
];

export function Footer() {
  const rootRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    registerGsap();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (!headlineRef.current || !rootRef.current) return;
        gsap.fromTo(
          headlineRef.current,
          { yPercent: 30, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            ease: "signature",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 80%",
              end: "top 30%",
              scrub: 1,
            },
          },
        );
      });
      mm.add("(max-width: 1023px)", () => {
        if (!headlineRef.current) return;
        gsap.fromTo(
          headlineRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "signature",
            scrollTrigger: {
              trigger: headlineRef.current,
              start: "top 85%",
              once: true,
            },
          },
        );
      });
    }, rootRef);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    // Плейсхолдер обработки: подключите реальный бекенд (Mailchimp/SendPulse/собственный API).
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer
      ref={rootRef}
      className="relative w-full overflow-hidden bg-[var(--color-bg-dark)] pt-32 pb-12"
      id="footer"
    >
      <div className="mx-auto max-w-7xl px-6">
        <h2
          ref={headlineRef}
          className="font-display h-display-xl text-balance text-white"
        >
          Готов изменить
          <br />
          свой мир?
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label
              htmlFor="newsletter"
              className="text-xs uppercase tracking-[0.3em] text-white/40"
            >
              Письма из мест, где заканчиваются карты
            </label>
            <div className="flex items-center gap-2 border-b border-white/15 pb-3 transition-colors focus-within:border-[var(--color-gold)]">
              <input
                id="newsletter"
                type="email"
                inputMode="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent text-lg text-white placeholder:text-white/30 focus:outline-none"
                aria-label="Email для рассылки"
                required
              />
              <MagneticButton
                type="submit"
                className="border border-white/30 px-5 py-2 text-xs uppercase tracking-[0.3em] text-white hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
              >
                Подписаться
              </MagneticButton>
            </div>
            <p
              className="text-xs text-white/50"
              aria-live="polite"
              role="status"
            >
              {submitted
                ? "Готово. Первое письмо придёт в течение недели."
                : "Раз в две недели. Без спама и продаж."}
            </p>
          </form>

          <ul className="flex flex-col gap-2">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="marquee-on-hover group flex items-center justify-between overflow-hidden border-b border-white/10 py-4 text-2xl text-white lg:text-3xl"
                  data-cursor-grow
                >
                  <span className="marquee-track font-display">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <span key={i} className="opacity-90">
                        {s.label}
                      </span>
                    ))}
                  </span>
                  <span
                    aria-hidden
                    className="ml-4 inline-block transition-transform duration-500 group-hover:translate-x-1"
                    style={{ transitionTimingFunction: "var(--ease-signature)" }}
                  >
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 text-xs uppercase tracking-[0.25em] text-white/40 lg:flex-row lg:items-center">
          <p>© {new Date().getFullYear()} TERRA INCOGNITA. Все маршруты собираются вручную.</p>
          <p>Made for travellers, not tourists.</p>
        </div>
      </div>
    </footer>
  );
}
