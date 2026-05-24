"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return { gsap, ScrollTrigger };
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  CustomEase.create("signature", "0.25, 1, 0.5, 1");
  CustomEase.create("emphasized", "0.7, 0, 0.3, 1");
  CustomEase.create("curtain", "0.86, 0, 0.07, 1");
  registered = true;
  return { gsap, ScrollTrigger };
}

export { gsap, ScrollTrigger };
