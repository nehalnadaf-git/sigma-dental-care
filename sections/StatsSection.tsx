"use client";

import {
  Sparkles, Stethoscope, Users, Building2, ArrowRight, ClipboardList
} from "lucide-react";
import { SectionLabel } from "@/components/SectionLabel";
import { ScrollReveal } from "@/components/ScrollReveal";

/* ─── Four pillars ───────────────────────────────────────────── */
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
  return (
    <section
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

      <div className="relative max-w-[780px] mx-auto px-5 sm:px-8 flex flex-col items-center text-center">

        {/* Label */}
        <ScrollReveal variant="fade-up" duration={0.5} start="top 92%">
          <SectionLabel icon={Sparkles} text="About Us" />
        </ScrollReveal>

        {/* Headline */}
        <ScrollReveal
          variant="fade-up"
          delay={0.06}
          duration={0.6}
          start="top 92%"
          className="font-display text-[2rem] sm:text-[2.6rem] lg:text-[3.1rem] font-medium text-apex-navy leading-[1.04] tracking-[-0.034em] mt-4"
        >
          <h2 style={{ margin: 0 }}>
            Apex Dental Clinic &amp;{" "}
            <span className="text-gradient">Implant Center</span>
          </h2>
        </ScrollReveal>

        {/* Location tag */}
        <ScrollReveal variant="scale-up" delay={0.1} duration={0.45} start="top 92%" className="mt-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-apex-cobalt/15 bg-apex-pearl/60">
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: "linear-gradient(135deg,#1B3A8C,#2554CC)" }}
            />
            <span className="text-[11px] font-normal tracking-[0.14em] uppercase text-apex-cobalt">
              Sulla Road, Keshwapur, Hubli
            </span>
          </div>
        </ScrollReveal>

        {/* Thin rule */}
        <ScrollReveal
          variant="clip-up"
          delay={0.14}
          duration={0.4}
          start="top 92%"
          className="w-12 h-[2px] rounded-full mt-7 bg-gradient-to-r from-apex-cobalt/40 to-apex-cyan/40"
        />

        {/* Description */}
        <ScrollReveal
          variant="fade-up"
          delay={0.18}
          duration={0.6}
          start="top 92%"
          className="text-[15.5px] sm:text-[16.5px] text-apex-muted leading-[1.8] mt-6 max-w-[620px]"
        >
          A premier dental facility offering a comprehensive range of services —
          from general dentistry to advanced dental implants — dedicated to
          providing exceptional care and personalised treatment plans so that
          every patient receives the highest standard of dental services.
        </ScrollReveal>

        {/* Four pillars */}
        <ScrollReveal
          variant="fade-up"
          delay={0.22}
          duration={0.55}
          start="top 92%"
          staggerChildren
          stagger={0.07}
          className="mt-10 grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-4 w-full"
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
                  <Icon className="w-4 h-4 sm:w-3.5 sm:h-3.5" style={{ color: p.color }} />
                </div>
                <span className="text-[12.5px] sm:text-[13px] font-medium text-apex-navy text-center sm:text-left leading-tight sm:whitespace-nowrap">
                  {p.label}
                </span>
              </div>
            );
          })}
        </ScrollReveal>

        {/* CTA */}
        <ScrollReveal variant="scale-up" delay={0.28} duration={0.45} start="top 95%" className="mt-9">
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
        </ScrollReveal>

      </div>
    </section>
  );
}
