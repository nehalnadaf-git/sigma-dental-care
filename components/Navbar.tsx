"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail, MessageCircle, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "About",       href: "#about",       num: "01" },
  { label: "Gallery",     href: "#gallery",      num: "02" },
  { label: "Services",    href: "#services",     num: "03" },
  { label: "Our Doctors", href: "#doctors",      num: "04" },
  { label: "FAQ",         href: "#faq",          num: "05" },
  { label: "Contact",     href: "#appointment",  num: "06" },
];

export function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const leftLinks  = navLinks.slice(0, 3);
  const rightLinks = navLinks.slice(3);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-3 pointer-events-none">
      <nav
        className={`
          pointer-events-auto w-full max-w-[1140px]
          grid grid-cols-[1fr_auto_1fr] items-center
          px-4 sm:px-8 h-[64px]
          transition-all duration-500
          ${scrolled
            ? "bg-white/96 backdrop-blur-2xl border border-apex-border shadow-[0_8px_32px_rgba(17,24,39,0.10)] rounded-[32px]"
            : "bg-white/82 backdrop-blur-xl border border-apex-border/60 shadow-[0_4px_20px_rgba(17,24,39,0.07)] rounded-[32px]"
          }
        `}
      >
        {/* ── Left Links (Desktop) | Logo+Name (Mobile) ── */}
        <div className="flex items-center">
          {/* Desktop nav links only */}
          <div className="hidden lg:flex items-center gap-8">
            {leftLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-normal text-apex-slate hover:text-apex-cobalt transition-colors duration-200 relative group uppercase tracking-wider"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-apex-cobalt rounded-full group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>
          {/* Mobile left spacer to balance the hamburger on right */}
          <div className="lg:hidden w-9 h-9" />
        </div>

        {/* ── Center Branding ── */}
        <a href="#" className="flex items-center gap-3 group flex-shrink-0 px-6" aria-label="Apex Dental Home">
          <div className="w-8 h-8 opacity-90">
            <img src="/images/tooth.webp" alt="Apex Dental logo" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
          </div>
          <div className="flex flex-col justify-center">
            <span className="block text-[13px] font-medium text-apex-navy tracking-[0.05em] font-display leading-none uppercase mb-1">
              Apex Dental
            </span>
            <span className="block text-[8px] font-normal text-apex-muted tracking-[0.12em] uppercase leading-none opacity-80">
              Clinic and Implant Center
            </span>
          </div>
        </a>

        {/* ── Right Links (Desktop) | Hamburger (Mobile) ── */}
        <div className="flex items-center justify-end">
          {/* Desktop right nav */}
          <div className="hidden lg:flex items-center gap-8">
            {rightLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-normal text-apex-slate hover:text-apex-cobalt transition-colors duration-200 relative group uppercase tracking-wider"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-apex-cobalt rounded-full group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Mobile — hamburger on right */}
          <button
            className="lg:hidden flex items-center justify-center w-9 h-9 text-apex-navy transition-colors hover:text-apex-cobalt"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════
          MOBILE FULL-SCREEN PREMIUM DRAWER
      ═══════════════════════════════════════════ */}

      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[60] lg:hidden"
        style={{
          background: "rgba(7,20,34,0.75)",
          backdropFilter: "blur(8px)",
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "auto" : "none",
          transition: "opacity 0.4s ease",
        }}
        onClick={() => setMobileOpen(false)}
      />

      {/* Drawer Panel */}
      <div
        className="fixed top-0 right-0 bottom-0 w-[85vw] max-w-[340px] z-[70] lg:hidden flex flex-col overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #071422 0%, #0B1D36 60%, #0F2850 100%)",
          transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.4s cubic-bezier(0.25,0.46,0.45,0.94)",
          boxShadow: "-16px 0 60px rgba(0,0,0,0.5)",
        }}
      >
        {/* Top accent stripe */}
        <div className="h-[2px] w-full bg-gradient-to-r from-apex-cobalt via-apex-cyan to-apex-green flex-shrink-0" />

        {/* Header row */}
        <div className="flex items-center justify-between px-6 pt-5 pb-2 flex-shrink-0">
          <span className="text-white/30 text-[10px] uppercase tracking-[0.25em]">Menu</span>
          <button
            onClick={() => setMobileOpen(false)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all border border-white/10"
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav Links + Tooth (footer-style layout) */}
        <div className="flex flex-1 overflow-hidden relative">
          {/* Nav links on the left */}
          <nav className="flex flex-col justify-center px-6 pt-4 pb-4 gap-0.5 flex-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="group py-3 transition-all duration-200"
              >
                <span className="text-[17px] font-normal text-white/70 group-hover:text-white transition-colors"
                  style={{ fontFamily: "inherit", letterSpacing: "0.01em" }}>
                  {link.label}
                </span>
              </a>
            ))}
          </nav>

          {/* Tooth image — floating right, like footer */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[130px] pointer-events-none select-none"
            style={{ filter: "drop-shadow(0 8px 40px rgba(14,165,233,0.18))" }}>
            <img src="/images/tooth.webp" alt="3D tooth" className="w-full object-contain opacity-90" />
          </div>
        </div>



        <div className="px-4 pb-12 flex-shrink-0 overflow-hidden bg-black/10">
          <div
            className="text-white font-display whitespace-nowrap select-none leading-none text-center"
            style={{ fontSize: "clamp(34px, 11vw, 44px)", fontWeight: 500, letterSpacing: "-0.03em" }}
          >
            .Apex Dental.
          </div>
          
          <div className="flex flex-col items-center mt-4">
            <p className="text-white/30 text-[9px] text-center tracking-[0.25em] uppercase">
              Clinic and Implant Center
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

