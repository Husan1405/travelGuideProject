"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { useIsDesktop, useReducedMotion } from "@/hooks/useMatchMedia";
import clsx from "clsx";

type Props = React.ComponentProps<typeof motion.button> & {
  /** Радиус зоны захвата в пикселях. По умолчанию 40px от границ кнопки. */
  captureRadius?: number;
  /** Максимальный сдвиг кнопки от центра, px. */
  maxShift?: number;
};

export function MagneticButton({
  children,
  captureRadius = 40,
  maxShift = 15,
  className,
  onMouseMove,
  onMouseLeave,
  ...rest
}: Props) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const isDesktop = useIsDesktop();
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.6 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (!isDesktop || reduced) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const max = Math.max(rect.width, rect.height) / 2 + captureRadius;
    if (dist > max) {
      x.set(0);
      y.set(0);
      return;
    }
    // Коэффициент магнита: чем ближе курсор к центру, тем меньше сдвиг
    const k = (1 - dist / max) * (maxShift / max);
    x.set(dx * k * 1.5);
    y.set(dy * k * 1.5);
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      className={clsx(
        "inline-flex items-center justify-center rounded-full transition-colors",
        className,
      )}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
