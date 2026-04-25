"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Sparkles, Stethoscope, Users, Building2, ArrowRight, ClipboardList
} from "lucide-react";
import { SectionLabel } from "@/components/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

/* ─── Three pillars only ─────────────────────────────────────── */
const PILLARS = [
  {
    icon: Stethoscope,
    label: "Comprehensive Services",
    gradient: "linear-gradient(135deg,#1B3A8C,#2554CC)",
    glow: "rgba(27,58,140,0.20)",
    bg: "#EEF2FF",
    color: "#1B3A8C",
  },
  {
    icon: Users,
    label: "Expert Team",
    gradient: "linear-gradient(135deg,#0EA5E9,#0284C7)",
    glow: "rgba(14,165,233,0.20)",
    bg: "#E0F2FE",
    color: "#0EA5E9",
  },
  {
    icon: Building2,
    label: "State-of-the-Art Facility",
    gradient: "linear-gradient(135deg,#059669,#10B981)",
    glow: "rgba(16,185,129,0.20)",
    bg: "#ECFDF5",
    color: "#10B981",
  },
  {
    icon: ClipboardList,
    label: "Customized Treatment Plans",
    gradient: "linear-gradient(135deg,#F59E0B,#F97316)",
    glow: "rgba(245,158,11,0.20)",
    bg: "#FFFBEB",
    color: "#D97706",
  },
];

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const trigger = {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      };

      /* Stagger every direct animated child */
      gsap.fromTo(
        innerRef.current?.querySelectorAll(".anim") ?? [],
        { opacity: 0, y: 28 },
        {
          opacity: 1, y: 0, duration: 0.65, ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: trigger,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 55% at 100% 0%,#EFF6FF 0%,transparent 55%)," +
          "radial-gradient(ellipse 60% 45% at 0% 100%,#F0FDF4 0%,transparent 50%)," +
          "#FFFFFF",
      }}
    >
      {/* Subtle dot grid */}
      <div className="absolute inset-0 dot-pattern opacity-[0.14] pointer-events-none" />

      {/* Decorative rings */}
      <div className="absolute -top-44 -right-44 w-[580px] h-[580px] rounded-full border border-apex-cobalt/[0.055] pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-[360px] h-[360px] rounded-full border border-apex-cobalt/[0.08] pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[340px] h-[340px] rounded-full bg-apex-green/[0.03] blur-3xl pointer-events-none" />

      <div
        ref={innerRef}
        className="relative max-w-[780px] mx-auto px-5 sm:px-8 flex flex-col items-center text-center"
      >

        {/* Label */}
        <div className="anim" style={{ opacity: 0 }}>
          <SectionLabel icon={Sparkles} text="About Us" />
        </div>

        {/* Headline */}
        <h2
          className="anim font-display text-[2rem] sm:text-[2.6rem] lg:text-[3.1rem] font-medium text-apex-navy leading-[1.04] tracking-[-0.034em] mt-4"
          style={{ opacity: 0 }}
        >
          Apex Dental Clinic &amp;{" "}
          <span className="text-gradient">Implant Center</span>
        </h2>

        {/* Location tag */}
        <div
          className="anim mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-apex-cobalt/15 bg-apex-pearl/60"
          style={{ opacity: 0 }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ background: "linear-gradient(135deg,#1B3A8C,#2554CC)" }}
          />
          <span className="text-[11px] font-normal tracking-[0.14em] uppercase text-apex-cobalt">
            Sulla Road, Keshwapur, Hubli
          </span>
        </div>

        {/* Thin rule */}
        <div className="anim w-12 h-[2px] rounded-full mt-7 bg-gradient-to-r from-apex-cobalt/40 to-apex-cyan/40" style={{ opacity: 0 }} />

        {/* Description */}
        <p
          className="anim text-[15.5px] sm:text-[16.5px] text-apex-muted leading-[1.8] mt-6 max-w-[620px]"
          style={{ opacity: 0 }}
        >
          A premier dental facility offering a comprehensive range of services —
          from general dentistry to advanced dental implants — dedicated to
          providing exceptional care and personalised treatment plans so that
          every patient receives the highest standard of dental services.
        </p>

        {/* Four pillars - Premium Glassmorphism Chips */}
        <div
          className="anim mt-10 grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-4 w-full"
          style={{ opacity: 0 }}
        >
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.label}
                className="group flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2.5 sm:gap-3 px-3 sm:px-5 py-3.5 sm:py-2.5 rounded-[20px] sm:rounded-full border border-white/60 bg-white/20 backdrop-blur-xl shadow-[0_8px_32px_rgba(27,58,140,0.08)] hover:bg-white/40 hover:border-white hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(27,58,140,0.12)] transition-all duration-300"
              >
                <div
                  className="w-9 h-9 sm:w-7 sm:h-7 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: p.bg, boxShadow: `0 4px 12px ${p.glow}` }}
                >
                  <Icon className="w-4.5 h-4.5 sm:w-3.5 sm:h-3.5" style={{ color: p.color }} />
                </div>
                <span className="text-[12.5px] sm:text-[13px] font-medium text-apex-navy text-center sm:text-left leading-tight sm:whitespace-nowrap">
                  {p.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="anim mt-9" style={{ opacity: 0 }}>
          <a
            href="#appointment"
            id="about-book-btn"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-white text-[14px] font-normal transition-all duration-200 hover:scale-[1.04] hover:shadow-[0_8px_30px_rgba(27,58,140,0.44)] group"
            style={{
              background: "linear-gradient(135deg,#1B3A8C 0%,#2554CC 100%)",
              boxShadow: "0 4px 22px rgba(27,58,140,0.36)",
            }}
          >
            Book Consultation
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
        </div>

      </div>
    </section>
  );
}

