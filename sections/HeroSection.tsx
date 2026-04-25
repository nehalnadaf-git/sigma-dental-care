"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, ChevronDown, MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────────────────────
   MOBILE HERO  (shown only on < md)
   Eyebrow pill → headline → sub-copy → rounded image card
   → doctor card → CTAs → location pill
───────────────────────────────────────────────────────────── */
function MobileHero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        rootRef.current!.querySelectorAll(".m-anim"),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.09, ease: "power3.out", delay: 0.1 }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} id="home" className="md:hidden flex flex-col bg-white pt-[72px] pb-8 px-5 min-h-svh">
      {/* Eyebrow pill */}
      <div className="m-anim mt-7 self-center">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-apex-border bg-white text-[10px] font-normal uppercase tracking-[0.14em] text-apex-muted shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-apex-cyan animate-pulse-soft" />
          Hello to a brighter smile…
        </span>
      </div>

      {/* Headline */}
      <h1 className="m-anim mt-5 font-display font-medium text-[2.45rem] leading-[1.05] tracking-[-0.035em] text-center text-[#0F1F4B]">
        Precision dentistry,<br />
        for a{" "}
        <em className="not-italic text-apex-cobalt">brilliant smile</em>
      </h1>

      {/* Sub-copy */}
      <p className="m-anim mt-4 text-center text-apex-muted text-[0.9rem] leading-relaxed px-2">
        Experience advanced implants, laser surgery &amp; specialized orthodontics in a state-of-the-art facility.
      </p>

      {/* Image card */}
      <div className="m-anim mt-6 relative rounded-3xl overflow-hidden shadow-elevated">
        <img src="/images/clinic/treatment-room.webp" alt="Apex Dental Clinic treatment room"
          className="w-full h-[52vw] max-h-[240px] object-cover object-center" loading="eager" fetchPriority="high" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,22,40,0.72) 0%, transparent 50%)" }} />


      </div>

      {/* Doctor card */}
      <div className="m-anim mt-4 flex items-center gap-3.5 px-4 py-3.5 rounded-2xl bg-apex-pearl border border-apex-border shadow-xs">
        <div className="flex -space-x-2.5 flex-shrink-0">
          {["/images/profile-specialist.webp", "/images/profile-doctor-2.webp"].map((src, i) => (
            <img key={i} src={src} alt={`Doctor ${i + 1}`} className="w-10 h-10 rounded-full object-cover border-2 border-white" />
          ))}
        </div>
        <div className="min-w-0">
          <p className="font-display font-medium text-[#0F1F4B] text-sm leading-tight truncate">Dr. Shafi Lohar &amp; Dr. Zaki Lohar</p>
          <p className="text-[11px] text-apex-muted mt-0.5">Implantology &amp; Cosmetic Dentistry</p>
          <p className="text-[10px] font-normal text-apex-cobalt mt-0.5 tracking-wide">APEX DENTAL CLINIC</p>
        </div>
      </div>

      {/* CTA buttons */}
      <div className="m-anim mt-6 grid grid-cols-2 gap-3">
        <a id="hero-book-btn-mobile" href="#appointment"
          className="flex items-center justify-center gap-2 py-3.5 bg-apex-cobalt text-white font-normal rounded-full text-sm shadow-button hover:bg-apex-cobalt-mid transition-all duration-300 hover:scale-[1.03] active:scale-95">
          Book Online
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
        <a id="hero-call-btn-mobile" href="tel:9740195137"
          className="flex items-center justify-center gap-2 py-3.5 rounded-full border border-apex-border text-sm font-normal text-apex-slate hover:border-apex-cobalt hover:text-apex-cobalt transition-all duration-200 active:scale-95">
          <Phone className="w-4 h-4" />
          Call Now
        </a>
      </div>

      {/* Location pill */}
      <div className="m-anim mt-5 self-center flex items-center gap-1.5">
        <MapPin className="w-3 h-3 text-apex-cobalt flex-shrink-0" />
        <span className="text-[10px] font-normal tracking-wide text-apex-muted text-center">
          Gadagkar Complex · Sulla Road · Keshwapur · Hubli
        </span>
      </div>

    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   DESKTOP HERO  (shown only on ≥ md)
   Inspired by mobile hero — same design language at 2-col scale.
   Left:  eyebrow pill → headline → sub-copy → specialty tags
          → doctor card → CTAs → location pill
   Right: rounded image card (clinic chip + hours overlay)
          + floating stats row
───────────────────────────────────────────────────────────── */
function DesktopHero() {
  const rootRef  = useRef<HTMLElement>(null);
  const leftRef  = useRef<HTMLDivElement>(null);
  const imgRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.08 });

      // Left column — fast stagger
      tl.fromTo(
        leftRef.current!.querySelectorAll(".d-anim"),
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: "power3.out" }
      );

      // Image card slides in from right simultaneously
      tl.fromTo(
        imgRef.current,
        { x: 40, opacity: 0, scale: 0.97 },
        { x: 0, opacity: 1, scale: 1, duration: 0.75, ease: "power3.out" },
        "-=0.55"
      );

    }, rootRef);
    return () => ctx.revert();
  }, []);

  const specialties = [
    { label: "Implantology",   color: "text-apex-cobalt bg-apex-cobalt/8 border-apex-cobalt/15" },
    { label: "Laser Dentistry",color: "text-apex-cyan   bg-apex-cyan/8   border-apex-cyan/15"   },
    { label: "Orthodontics",   color: "text-apex-green  bg-apex-green/8  border-apex-green/15"  },
  ];

  return (
    <section
      ref={rootRef}
      id="home"
      className="hidden md:flex flex-col bg-white overflow-hidden relative"
      style={{ minHeight: "100svh" }}
    >
      {/* Mesh background */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background:
          "radial-gradient(ellipse 65% 55% at 75% 50%, #EFF6FF 0%, transparent 65%)," +
          "radial-gradient(ellipse 50% 40% at 8%  85%, #F0FDF4 0%, transparent 55%)",
      }} />
      <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />

      {/* Navbar spacer */}
      <div className="h-[72px] flex-shrink-0" />

      {/* ── Main 2-column grid ── */}
      <div className="relative flex-1 max-w-[1200px] mx-auto w-full px-5 sm:px-6 lg:px-8 flex items-center">
        <div className="w-full grid grid-cols-2 gap-10 xl:gap-16 items-center py-10 lg:py-12">

          {/* ══ LEFT ══ */}
          <div ref={leftRef} className="flex flex-col">

            {/* Eyebrow pill */}
            <div className="d-anim mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-apex-border bg-white text-[11px] font-normal uppercase tracking-[0.16em] text-apex-muted shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-apex-cyan animate-pulse-soft" />
                Hello to a brighter smile…
              </span>
            </div>

            {/* Headline */}
            <h1
              className="d-anim font-display font-medium leading-[1.03] tracking-[-0.035em] text-[#0F1F4B] mb-5"
              style={{ fontSize: "clamp(2.3rem, 4vw, 3.7rem)" }}
            >
              Precision dentistry,<br />
              for a{" "}
              <em className="not-italic text-apex-cobalt">brilliant smile</em>
            </h1>

            {/* Sub-copy */}
            <p
              className="d-anim text-apex-muted leading-relaxed mb-6 max-w-[400px]"
              style={{ fontSize: "clamp(0.875rem, 1.1vw, 0.975rem)" }}
            >
              Experience advanced implants, laser surgery &amp; specialized orthodontics in a state-of-the-art facility.
            </p>

            {/* Specialty tags */}
            <div className="d-anim flex flex-wrap gap-2 mb-8">
              {specialties.map((s) => (
                <span key={s.label} className={`px-3.5 py-1.5 text-[11px] font-normal rounded-full border ${s.color}`}>
                  {s.label}
                </span>
              ))}
            </div>

            {/* Doctor card */}
            <div className="d-anim mb-8">
              <div className="inline-flex items-center gap-3.5 px-5 py-4 rounded-2xl bg-apex-pearl border border-apex-border shadow-xs hover:shadow-card transition-all duration-300 cursor-default">
                <div className="flex -space-x-3 flex-shrink-0">
                  {["/images/profile-specialist.webp", "/images/profile-doctor-2.webp"].map((src, i) => (
                    <img key={i} src={src} alt={`Doctor ${i + 1}`}
                      className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-xs" />
                  ))}
                </div>
                <div>
                  <p className="font-display font-medium text-[#0F1F4B] text-[15px] leading-tight">
                    Dr. Shafi Lohar &amp; Dr. Zaki Lohar
                  </p>
                  <p className="text-[12px] text-apex-muted mt-0.5">Implantology &amp; Cosmetic Dentistry</p>
                  <p className="text-[10px] font-normal text-apex-cobalt mt-0.5 tracking-[0.14em] uppercase">
                    Apex Dental Clinic
                  </p>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="d-anim flex items-center gap-3 mb-7">
              <a id="hero-book-btn" href="#appointment"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-apex-cobalt text-white font-normal rounded-full text-sm shadow-button hover:bg-apex-cobalt-mid hover:shadow-[0_6px_28px_rgba(27,58,140,0.40)] hover:scale-[1.03] transition-all duration-200">
                Book Online
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a id="hero-call-btn" href="tel:9740195137"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-apex-border text-sm font-normal text-apex-slate hover:border-apex-cobalt hover:text-apex-cobalt hover:bg-apex-pearl transition-all duration-200">
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>

            {/* Location pill */}
            <div className="d-anim flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-apex-cobalt flex-shrink-0" />
              <span className="text-[11px] font-normal text-apex-muted tracking-wide">
                Gadagkar Complex · Sulla Road · Keshwapur · Hubli
              </span>
            </div>
          </div>

          {/* ══ RIGHT ══ */}
          <div className="flex flex-col gap-4">

            {/* Rounded image card */}
            <div
              ref={imgRef}
              className="relative rounded-[28px] overflow-hidden shadow-elevated"
              style={{ opacity: 0, height: "clamp(300px, 38vw, 500px)" }}
            >
              <img
                src="/images/clinic/treatment-room.webp"
                alt="Apex Dental Clinic treatment room — Hubli"
                className="w-full h-full object-cover object-center"
                loading="eager"
                fetchPriority="high"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(10,22,40,0.75) 0%, transparent 50%)" }} />






            </div>


          </div>
        </div>
      </div>



      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 opacity-30"
        style={{ animation: "float 2.5s ease-in-out infinite" }}>
        <ChevronDown className="w-5 h-5 text-[#0F1F4B]" />
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   EXPORT — renders both; CSS hides correct one per breakpoint
───────────────────────────────────────────────────────────── */
export function HeroSection() {
  return (
    <>
      <MobileHero />
      <DesktopHero />
    </>
  );
}

