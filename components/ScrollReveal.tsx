"use client";

import { useRef, useEffect, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RevealVariant } from "@/hooks/useScrollReveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollRevealProps {
  children?: React.ReactNode;
  className?: string;
  style?: CSSProperties;

  /** Animation variant */
  variant?: RevealVariant;
  /** Per-element delay in seconds */
  delay?: number;
  /** Duration in seconds */
  duration?: number;
  /** Translate distance in px */
  distance?: number;
  /** GSAP ease string */
  ease?: string;

  /** If set, stagger direct children instead of the wrapper */
  staggerChildren?: boolean;
  /** Per-child stagger in seconds */
  stagger?: number;

  /** ScrollTrigger start */
  start?: string;
  /** Whether to only trigger once */
  once?: boolean;

  // Legacy aliases (backward compat)
  direction?: "up" | "down" | "left" | "right";
  y?: number;
  x?: number;
}

const directionToVariant: Record<string, RevealVariant> = {
  up: "fade-up",
  down: "fade-down",
  left: "fade-left",
  right: "fade-right",
};

export function ScrollReveal({
  children,
  className = "",
  style,
  variant,
  delay = 0,
  duration = 0.55,
  distance = 28,
  ease = "power3.out",
  staggerChildren = false,
  stagger = 0.08,
  start = "top 90%",
  once = true,
  // legacy
  direction,
  y,
  x,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Resolve variant (legacy direction support)
  const resolvedVariant: RevealVariant =
    variant ??
    (direction ? directionToVariant[direction] ?? "fade-up" : "fade-up");

  // Resolve distance (legacy y/x support)
  const resolvedDistance = y ?? x ?? distance;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect prefers-reduced-motion
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(el, { opacity: 1, clearProps: "all" });
      return;
    }

    const targets = staggerChildren
      ? Array.from(el.children) as HTMLElement[]
      : [el];

    if (targets.length === 0) return;

    const fromVars: gsap.TweenVars = { opacity: 0 };
    const toVars: gsap.TweenVars = {
      opacity: 1,
      duration,
      delay,
      ease,
      stagger: staggerChildren ? stagger : 0,
      clearProps: "opacity,transform,clip-path",
      scrollTrigger: {
        trigger: el,
        start,
        once,
      },
    };

    switch (resolvedVariant) {
      case "fade-up":
        fromVars.y = resolvedDistance;
        toVars.y = 0;
        break;
      case "fade-down":
        fromVars.y = -resolvedDistance;
        toVars.y = 0;
        break;
      case "fade-left":
        fromVars.x = resolvedDistance;
        toVars.x = 0;
        break;
      case "fade-right":
        fromVars.x = -resolvedDistance;
        toVars.x = 0;
        break;
      case "scale-up":
        fromVars.scale = 0.93;
        fromVars.y = resolvedDistance * 0.5;
        toVars.scale = 1;
        toVars.y = 0;
        break;
      case "clip-up":
        fromVars.clipPath = "inset(100% 0% 0% 0%)";
        fromVars.y = resolvedDistance * 0.4;
        toVars.clipPath = "inset(0% 0% 0% 0%)";
        toVars.y = 0;
        break;
      case "none":
        // Instant show
        gsap.set(targets, { opacity: 1 });
        return;
    }

    const tween = gsap.fromTo(targets, fromVars, toVars);

    return () => {
      tween.kill();
    };
  }, [resolvedVariant, delay, duration, resolvedDistance, ease, staggerChildren, stagger, start, once]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0, ...style }}>
      {children}
    </div>
  );
}
