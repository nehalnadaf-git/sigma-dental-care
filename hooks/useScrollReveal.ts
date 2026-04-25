"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export type RevealVariant =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "scale-up"
  | "clip-up"
  | "none";

interface UseScrollRevealOptions {
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  distance?: number;
  ease?: string;
  /** CSS selector for children to stagger instead of the root element */
  staggerSelector?: string;
  stagger?: number;
  /** start position e.g. "top 88%" */
  start?: string;
  once?: boolean;
  scrub?: boolean | number;
}

/** Single shared GSAP context key so we don't re-register on HMR */
let _registered = false;
function ensureRegistered() {
  if (_registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  _registered = true;
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollRevealOptions = {}
) {
  const ref = useRef<T>(null);

  const {
    variant = "fade-up",
    delay = 0,
    duration = 0.55,
    distance = 28,
    ease = "power3.out",
    staggerSelector,
    stagger = 0.08,
    start = "top 90%",
    once = true,
    scrub = false,
  } = options;

  useEffect(() => {
    ensureRegistered();
    const el = ref.current;
    if (!el) return;

    // Respect prefers-reduced-motion
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(el, { opacity: 1, x: 0, y: 0, scale: 1 });
      return;
    }

    const targets = staggerSelector
      ? el.querySelectorAll<HTMLElement>(staggerSelector)
      : [el];

    if (targets.length === 0) return;

    const fromVars: gsap.TweenVars = { opacity: 0 };
    const toVars: gsap.TweenVars = {
      opacity: 1,
      duration,
      delay,
      ease,
      stagger: staggerSelector ? stagger : 0,
      scrollTrigger: {
        trigger: el,
        start,
        once,
        scrub: scrub || false,
      },
    };

    switch (variant) {
      case "fade-up":
        fromVars.y = distance;
        toVars.y = 0;
        break;
      case "fade-down":
        fromVars.y = -distance;
        toVars.y = 0;
        break;
      case "fade-left":
        fromVars.x = distance;
        toVars.x = 0;
        break;
      case "fade-right":
        fromVars.x = -distance;
        toVars.x = 0;
        break;
      case "scale-up":
        fromVars.scale = 0.92;
        fromVars.y = distance * 0.5;
        toVars.scale = 1;
        toVars.y = 0;
        break;
      case "clip-up":
        fromVars.clipPath = "inset(100% 0% 0% 0%)";
        fromVars.y = distance * 0.5;
        toVars.clipPath = "inset(0% 0% 0% 0%)";
        toVars.y = 0;
        break;
      case "none":
        break;
    }

    const tween = gsap.fromTo(targets, fromVars, toVars);
    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === el) t.kill();
      });
    };
  }, [variant, delay, duration, distance, ease, staggerSelector, stagger, start, once, scrub]);

  return ref;
}
