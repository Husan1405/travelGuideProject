"use client";

import { useEffect, useRef, useState } from "react";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/gsap";
import { destinations, type Destination } from "@/data/destinations";
import { MagneticButton } from "./MagneticButton";

export function Horizon() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<Destination["id"] | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    registerGsap();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const section = sectionRef.current;
        const track = trackRef.current;
        if (!section || !track) return;

        const totalScroll = () => track.scrollWidth - window.innerWidth;

        const tween = gsap.to(track, {
          x: () => -totalScroll(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${totalScroll()}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "signature",
            scrollTrigger: {
              trigger: section,
              start: "top 70%",
              once: true,
            },
          },
        );

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>(".horizon-card").forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "signature",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                once: true,
              },
            },
          );
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  const handleSelect = (d: Destination) => {
    setActiveId((prev) => (prev === d.id ? null : d.id));
    if (typeof document !== "undefined") {
      document.documentElement.style.setProperty(
        "--color-page",
        activeId === d.id ? "var(--color-bg-dark)" : d.color,
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[var(--color-bg-dark)] py-24 lg:h-screen lg:py-0 lg:overflow-hidden"
      id="horizon"
    >
      <div
        ref={headerRef}
        className="pointer-events-none absolute inset-x-0 top-0 z-10 px-6 pt-8 lg:px-12 lg:pt-12"
      >
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/50">
              02 — The Horizon
            </p>
            <h2 className="font-display h-display-lg mt-2 text-white">
              Три горизонта
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm text-white/60 lg:block">
            Прокрутите вправо. Каждая карточка — отдельная редакция и отдельный маршрут.
          </p>
        </div>
      </div>

      <div className="relative lg:h-full lg:flex lg:items-center">
        <div
          ref={trackRef}
          className="flex flex-col gap-8 px-6 lg:flex-row lg:gap-16 lg:px-[12vw] lg:will-change-transform"
        >
          {destinations.map((d) => (
            <HorizonCard
              key={d.id}
              destination={d}
              isActive={activeId === d.id}
              onSelect={() => handleSelect(d)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function HorizonCard({
  destination: d,
  isActive,
  onSelect,
}: {
  destination: Destination;
  isActive: boolean;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window === "undefined") return;
    if (window.innerWidth < 1024) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    // Тilt-коэффициент: -6deg..+6deg при движении курсора через карточку
    card.style.transform = `perspective(1200px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg) translate3d(0,0,0)`;
  };

  const resetTilt = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)";
  };

  return (
    <article
      className="horizon-card group relative w-[85vw] flex-shrink-0 lg:w-[36rem]"
      data-cursor-grow
    >
      <div
        ref={cardRef}
        onMouseMove={handleTilt}
        onMouseLeave={resetTilt}
        className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/10 transition-[transform] duration-500 will-change-transform"
        style={{
          backgroundColor: d.color,
          transitionTimingFunction: "var(--ease-signature)",
        }}
      >
        {/* Фоновое фото направления — заполняет карточку с лёгким зумом для tilt-эффекта */}
        <img
          src={d.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full scale-110 object-cover transition-transform duration-700 ease-out group-hover:scale-100"
        />
        {/* Тонировка фирменным цветом региона + читаемость текста снизу */}
        <div
          className="absolute inset-0 mix-blend-multiply"
          style={{
            background: `linear-gradient(180deg, ${d.color}33 0%, ${d.color}99 100%)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,0.55) 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-15"
          style={{
            background:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.65'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/></svg>\")",
          }}
        />

        <div className="relative flex h-full flex-col justify-between p-8 lg:p-10">
          <div className="flex items-center justify-between">
            <span
              className="font-mono text-xs tracking-widest"
              style={{ color: d.textOnColor, opacity: 0.7 }}
            >
              {d.index} / {destinations.length.toString().padStart(2, "0")}
            </span>
            <span
              className="font-mono text-xs tracking-widest"
              style={{ color: d.textOnColor, opacity: 0.7 }}
            >
              {d.coordinates}
            </span>
          </div>

          <div>
            <p
              className="mb-3 text-xs uppercase tracking-[0.35em]"
              style={{ color: d.textOnColor, opacity: 0.75 }}
            >
              {d.element}
            </p>
            <h3
              className="font-display h-display-lg"
              style={{ color: d.textOnColor }}
            >
              {d.name}
            </h3>
            <p
              className="mt-3 text-base"
              style={{ color: d.textOnColor, opacity: 0.85 }}
            >
              {d.subtitle}
            </p>
            <p
              className="mt-6 max-w-md text-sm leading-relaxed"
              style={{ color: d.textOnColor, opacity: 0.75 }}
            >
              {d.description}
            </p>

            <div className="mt-8">
              <MagneticButton
                onClick={onSelect}
                className="border px-5 py-2.5 text-xs uppercase tracking-[0.3em]"
                style={{
                  borderColor: d.textOnColor,
                  color: d.textOnColor,
                  backgroundColor: isActive ? d.textOnColor : "transparent",
                }}
              >
                {isActive ? "Сбросить фон" : "Окрасить страницу"}
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
