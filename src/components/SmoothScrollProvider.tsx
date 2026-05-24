"use client";

import { useIsDesktop, useReducedMotion } from "@/hooks/useMatchMedia";
import { useLenis } from "@/hooks/useLenis";
import { useEffect } from "react";
import { registerGsap } from "@/lib/gsap";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const isDesktop = useIsDesktop();
  const reduced = useReducedMotion();

  useEffect(() => {
    registerGsap();
  }, []);

  useLenis(isDesktop && !reduced);

  return <>{children}</>;
}
