"use client";

import { useRef, useEffect, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RevealVariant } from "@/hooks/useScrollReveal";

interface ScrollRevealProps {
  children?: React.ReactNode;
  className?: string;
  style?: CSSProperties;

  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  distance?: number;
  ease?: string;

  staggerChildren?: boolean;
  stagger?: number;

  start?: string;
  once?: boolean;

  // Legacy aliases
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
  start,
  once = true,
  direction,
  y,
  x,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const resolvedVariant: RevealVariant =
    variant ?? (direction ? directionToVariant[direction] ?? "fade-up" : "fade-up");

  const resolvedDistance = y ?? x ?? distance;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const el = ref.current;
    if (!el) return;

    // Respect prefers-reduced-motion — make visible immediately
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el, { opacity: 1, x: 0, y: 0, scale: 1, clipPath: "none" });
      return;
    }

    if (resolvedVariant === "none") {
      gsap.set(el, { opacity: 1 });
      return;
    }

    // Mobile-first: detect touch/mobile devices
    const isMobile =
      window.matchMedia("(pointer: coarse)").matches &&
      window.innerWidth < 1024;

    // Mobile optimisations:
    // – Fire as soon as the element's top edge enters the viewport bottom
    // – No delay (stacked delays feel sluggish on mobile)
    // – Slightly shorter distance & duration for snappier feel
    const resolvedStart = start ?? (isMobile ? "top 100%" : "top 88%");
    const resolvedDelay = isMobile ? 0 : delay;
    const resolvedDuration = isMobile ? Math.min(duration, 0.45) : duration;
    const resolvedDist = isMobile ? Math.round(resolvedDistance * 0.6) : resolvedDistance;
    const resolvedStagger = isMobile ? Math.min(stagger, 0.05) : stagger;

    // Build from/to vars
    const fromVars: gsap.TweenVars = { opacity: 0 };
    const toVars: gsap.TweenVars = {
      opacity: 1,
      duration: resolvedDuration,
      delay: resolvedDelay,
      ease,
      scrollTrigger: {
        trigger: el,
        start: resolvedStart,
        once,
        invalidateOnRefresh: true,
      },
    };

    switch (resolvedVariant) {
      case "fade-up":
        fromVars.y = resolvedDist;
        toVars.y = 0;
        break;
      case "fade-down":
        fromVars.y = -resolvedDist;
        toVars.y = 0;
        break;
      case "fade-left":
        fromVars.x = resolvedDist;
        toVars.x = 0;
        break;
      case "fade-right":
        fromVars.x = -resolvedDist;
        toVars.x = 0;
        break;
      case "scale-up":
        fromVars.scale = isMobile ? 0.96 : 0.93;
        fromVars.y = resolvedDist * 0.5;
        toVars.scale = 1;
        toVars.y = 0;
        break;
      case "clip-up":
        fromVars.clipPath = "inset(100% 0% 0% 0%)";
        fromVars.y = resolvedDist * 0.4;
        toVars.clipPath = "inset(0% 0% 0% 0%)";
        toVars.y = 0;
        break;
    }

    let tween: gsap.core.Tween;

    if (staggerChildren) {
      // Wrapper must be visible — children animate individually
      gsap.set(el, { opacity: 1 });
      const kids = Array.from(el.children) as HTMLElement[];
      if (kids.length === 0) return;
      // Set all children to initial invisible state
      gsap.set(kids, fromVars);
      tween = gsap.to(kids, { ...toVars, stagger: resolvedStagger });
    } else {
      // Animate the wrapper itself
      tween = gsap.fromTo(el, fromVars, toVars);
    }

    return () => {
      tween?.kill();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedVariant, delay, duration, resolvedDistance, ease, staggerChildren, stagger, start, once]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        // Initial hidden state for non-stagger case
        // For staggerChildren, we override this in useEffect via gsap.set(el, { opacity: 1 })
        opacity: 0,
        willChange: "opacity, transform",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
