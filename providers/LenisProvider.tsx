"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Detect true mobile — Lenis smooth scroll can feel wrong on some touch devices
    const isMobileTouchDevice =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches &&
      window.innerWidth < 768;

    // On mobile touch, skip Lenis (browser native is smoother)
    // but still wire GSAP ScrollTrigger to native scroll
    if (isMobileTouchDevice) {
      ScrollTrigger.defaults({ start: "top 92%" });
      window.addEventListener("scroll", ScrollTrigger.update, { passive: true });
      return () => {
        window.removeEventListener("scroll", ScrollTrigger.update);
      };
    }

    // Desktop + tablet: Lenis smooth scroll
    const lenis = new Lenis({
      lerp: 0.1,          // slightly snappier than before (was 0.08)
      autoRaf: false,     // we drive RAF ourselves for GSAP sync
      syncTouch: false,   // native on touch
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time);
      ScrollTrigger.update();
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Mobile-friendly ScrollTrigger defaults
    ScrollTrigger.defaults({
      start: "top 90%",
    });

    return () => {
      lenis.destroy();
      gsap.ticker.remove(raf);
    };
  }, []);

  return <>{children}</>;
}
