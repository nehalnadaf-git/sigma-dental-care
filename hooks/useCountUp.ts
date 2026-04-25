"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useCountUp(end: number, duration = 1.5, suffix = "") {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: "top 80%",
      once: true,
      onEnter: () => {
        const obj = { value: 0 };
        gsap.to(obj, {
          value: end,
          duration,
          ease: "power2.out",
          snap: { value: 1 },
          onUpdate: () => setCount(Math.round(obj.value)),
        });
      },
    });
    return () => trigger.kill();
  }, [end, duration]);

  return { ref, display: `${count}${suffix}` };
}

