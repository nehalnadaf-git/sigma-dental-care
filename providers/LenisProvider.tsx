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
      window.innerWidth < 1024;

    if (isTouchDevice) {
      // Mobile/tablet: use native scroll — no Lenis (avoids double-scroll jank)
      // Set aggressive defaults: fire animations as soon as element enters viewport
      ScrollTrigger.defaults({
        start: "top 100%",
        invalidateOnRefresh: true,
      });

      // Keep ScrollTrigger in sync on every native scroll tick
      const onScroll = () => ScrollTrigger.update();
      window.addEventListener("scroll", onScroll, { passive: true });

      // Refresh after page fully loads (fonts, images) to fix stale measurements
      const onLoad = () => {
        ScrollTrigger.refresh(true);
      };
      if (document.readyState === "complete") {
        // Already loaded
        setTimeout(() => ScrollTrigger.refresh(true), 100);
      } else {
        window.addEventListener("load", onLoad, { once: true });
      }

      // Also refresh after a short delay to catch late-rendering elements
      const t1 = setTimeout(() => ScrollTrigger.refresh(true), 500);
      const t2 = setTimeout(() => ScrollTrigger.refresh(true), 1500);

      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("load", onLoad);
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }

    // Desktop: Lenis smooth scroll synced with GSAP
    ScrollTrigger.defaults({
      invalidateOnRefresh: true,
    });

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

    // Refresh after load to fix stale measurements
    const onLoad = () => {
      setTimeout(() => ScrollTrigger.refresh(true), 100);
    };
    if (document.readyState === "complete") {
      setTimeout(() => ScrollTrigger.refresh(true), 100);
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      lenis.destroy();
      gsap.ticker.remove(rafCallback);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return <>{children}</>;
}
