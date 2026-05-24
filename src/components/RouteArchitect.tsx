"use client";

import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import clsx from "clsx";

const SEASONS = ["Зима", "Лето"] as const;
const DIFFICULTIES = ["Трекинг", "Фото-тур", "Экстрим"] as const;

type Season = (typeof SEASONS)[number];
type Difficulty = (typeof DIFFICULTIES)[number];

const ROUTES: Record<`${Season}-${Difficulty}`, RouteCard> = {
  "Зима-Трекинг": {
    title: "Снежные тропы Ландманналаугара",
    duration: "8 дней",
    distance: "62 км",
    summary:
      "Маршрут по разноцветным риолитовым горам Исландии в зимнем варианте: хижины, термальные источники, минимум людей.",
  },
  "Зима-Фото-тур": {
    title: "Северное сияние и айсберги Йёкюльсаурлоун",
    duration: "10 дней",
    distance: "по машинам",
    summary:
      "Охота за светом с гидом-фотографом: голубой час над лагуной, ледяные пещеры, заброшенные DC-3 на Соулхеймасандуре.",
  },
  "Зима-Экстрим": {
    title: "Зимний траверс Серро-Кастильо",
    duration: "12 дней",
    distance: "85 км",
    summary:
      "Снежные перевалы Патагонии в межсезонье. Только опытные группы, обязательный медосмотр и страховка.",
  },
  "Лето-Трекинг": {
    title: "Большой круг Торрес-дель-Пайне",
    duration: "11 дней",
    distance: "130 км",
    summary:
      "Классический O-маршрут с ночёвками в кемпингах. Серро-Торре, перевал Джон Гарднер, ледник Грей.",
  },
  "Лето-Фото-тур": {
    title: "Дюны Соссусфлей на рассвете",
    duration: "9 дней",
    distance: "по машинам и пешком",
    summary:
      "Намибия в режиме фото-экспедиции: Dead Vlei, Big Daddy, Kolmanskop. Сопровождение профильного фотографа.",
  },
  "Лето-Экстрим": {
    title: "Skeleton Coast 4×4",
    duration: "14 дней",
    distance: "1200 км",
    summary:
      "Закрытая зона Намибии в формате экспедиции: только разрешения, спутниковая связь, два внедорожника.",
  },
};

type RouteCard = {
  title: string;
  duration: string;
  distance: string;
  summary: string;
};

export function RouteArchitect() {
  const [season, setSeason] = useState<Season>("Лето");
  const [difficulty, setDifficulty] = useState<Difficulty>("Трекинг");
  const route = ROUTES[`${season}-${difficulty}`];
  const cardKey = `${season}-${difficulty}`;

  return (
    <section
      className="relative w-full bg-[var(--color-bg-dark)] py-24 lg:py-32"
      id="routes"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/50">
              04 — Route Architect
            </p>
            <h2 className="font-display h-display-lg mt-2 text-white">
              Соберите маршрут под себя
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/60">
            Скажите, какой сезон и формат вам ближе — покажем заготовку. Дальше дорабатываем вместе с куратором.
          </p>
        </div>

        <LayoutGroup>
          <div className="flex flex-col gap-6">
            <PillGroup
              label="Сезон"
              options={SEASONS}
              value={season}
              onChange={setSeason}
              groupId="season"
            />
            <PillGroup
              label="Сложность"
              options={DIFFICULTIES}
              value={difficulty}
              onChange={setDifficulty}
              groupId="difficulty"
            />
          </div>
        </LayoutGroup>

        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.article
              key={cardKey}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
              className="glass relative rounded-3xl p-8 lg:p-12"
            >
              <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
                    {season} · {difficulty}
                  </p>
                  <h3 className="font-display h-display-md mt-3 text-white">
                    {route.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75">
                    {route.summary}
                  </p>
                </div>
                <dl className="grid grid-cols-2 gap-4 text-white/80">
                  <Stat label="Длительность" value={route.duration} />
                  <Stat label="Дистанция" value={route.distance} />
                </dl>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function PillGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  groupId,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  groupId: string;
}) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
      <span className="text-xs uppercase tracking-[0.3em] text-white/40 lg:w-28">
        {label}
      </span>
      <div className="flex flex-wrap gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1.5">
        {options.map((opt) => {
          const active = opt === value;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              className={clsx(
                "relative isolate rounded-full px-5 py-2 text-sm transition-colors",
                active ? "text-[var(--color-bg-dark)]" : "text-white/70 hover:text-white",
              )}
            >
              {active && (
                <motion.span
                  layoutId={`pill-${groupId}`}
                  className="absolute inset-0 -z-10 rounded-full bg-[var(--color-gold)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.3em] text-white/40">{label}</dt>
      <dd className="font-display mt-1 text-2xl text-white">{value}</dd>
    </div>
  );
}
