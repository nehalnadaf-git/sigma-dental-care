"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Register here — inside useEffect so it only runs client-side
    gsap.registerPlugin(ScrollTrigger);

    const isTouchDevice =
      window.matchMedia("(pointer: coarse)").matches &&
      window.innerWidth < 768;

    if (isTouchDevice) {
      // Mobile: use native scroll, just keep ScrollTrigger updated
      ScrollTrigger.defaults({ start: "top 92%" });
      const onScroll = () => ScrollTrigger.update();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    // Desktop/tablet: Lenis smooth scroll synced with GSAP
    const lenis = new Lenis({
      lerp: 0.12,
      autoRaf: false, // we drive the RAF manually via GSAP ticker
      syncTouch: false,
    });

    // Wire Lenis scroll events → ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis via GSAP ticker
    // GSAP ticker gives time in SECONDS → Lenis expects MILLISECONDS
    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(rafCallback);
    };
  }, []);

  return <>{children}</>;
}
