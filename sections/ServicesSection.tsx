"use client";

import { useState } from "react";
import { ArrowRight, Stethoscope, ChevronDown, ChevronUp } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionLabel } from "@/components/SectionLabel";
import { useCountUp } from "@/hooks/useCountUp";

type ServiceCategory = "speciality" | "treatment";

interface Service {
  title: string;
  description: string;
  category: ServiceCategory;
  image: string;
  tag: string;
}

const services: Service[] = [
  {
    title: "Dental Implants",
    description:
      "Permanent, natural-looking tooth replacements carefully planned and placed for long-lasting results.",
    category: "speciality",
    image: "/images/services/05_dental_implants.webp",
    tag: "Precision Planning",
  },
  {
    title: "Root Canals",
    description:
      "Painless RCT using modern rotary instruments — save your natural tooth and eliminate infection fast.",
    category: "speciality",
    image: "/images/services/14_root_canals.webp",
    tag: "Painless Procedure",
  },
  {
    title: "Oral Surgery",
    description:
      "Minimal invasive dentistry, surgical tooth extractions, and oral & maxillofacial procedures.",
    category: "speciality",
    image: "/images/services/oral_surgery.webp",
    tag: "Expert Surgeons",
  },
  {
    title: "Emergency Care",
    description:
      "Prompt, expert treatment for dental emergencies — from severe toothache to trauma and broken teeth.",
    category: "speciality",
    image: "/images/services/07_emergency_care.webp",
    tag: "Same-Day Care",
  },
  {
    title: "Cosmetic Procedures",
    description:
      "A full suite of aesthetic treatments to perfect your smile — from contouring to complete makeovers.",
    category: "speciality",
    image: "/images/services/04_cosmetic_procedures.webp",
    tag: "Smile Design",
  },
  {
    title: "Teeth Whitening",
    description:
      "Professional in-clinic whitening treatments for a noticeably brighter, confident smile.",
    category: "treatment",
    image: "/images/services/01_teeth_whitening.webp",
    tag: "Cosmetic Dentistry",
  },
  {
    title: "Veneers & Crowns",
    description:
      "Dental laminates and fixed prosthodontics crafted for perfect aesthetics and durability.",
    category: "treatment",
    image: "/images/services/17_veneers_crowns.webp",
    tag: "Aesthetic Restoration",
  },
  {
    title: "Teeth Reshaping",
    description:
      "Precise tooth contouring and reshaping to restore natural form, function and aesthetics.",
    category: "treatment",
    image: "/images/services/16_teeth_reshaping.webp",
    tag: "Precise Contouring",
  },
  {
    title: "Dentures & Bridges",
    description:
      "High-quality removable and fixed prosthetics restoring function and natural appearance.",
    category: "treatment",
    image: "/images/services/06_dentures_bridges.webp",
    tag: "Full Restoration",
  },

  {
    title: "Fillings & Sealants",
    description:
      "Durable tooth-coloured fillings and protective sealants to stop decay and preserve healthy teeth.",
    category: "treatment",
    image: "/images/services/09_fillings_sealants.webp",
    tag: "Decay Prevention",
  },
  {
    title: "Extractions",
    description:
      "Safe, pain-managed tooth extractions including wisdom teeth, performed with expert care.",
    category: "treatment",
    image: "/images/services/08_extractions.webp",
    tag: "Safe & Gentle",
  },
  {
    title: "Mouth Guards",
    description:
      "Custom-fitted guards for sports protection, teeth grinding (bruxism), and jaw clenching.",
    category: "treatment",
    image: "/images/services/10_mouth_guards.webp",
    tag: "Custom Fit",
  },
  {
    title: "Paediatrics",
    description:
      "Gentle, child-friendly dental care ensuring healthy smiles from an early age.",
    category: "treatment",
    image: "/images/services/13_paediatrics.webp",
    tag: "Kids Dental Care",
  },
  {
    title: "Teeth Cleaning",
    description:
      "Professional deep cleaning to remove plaque, calculus and stains for healthier gums.",
    category: "treatment",
    image: "/images/services/15_teeth_cleaning.webp",
    tag: "Preventive Care",
  },
  {
    title: "Check-ups",
    description:
      "Comprehensive oral examinations to catch issues early and keep your dental health on track.",
    category: "treatment",
    image: "/images/services/03_checkups.webp",
    tag: "Routine Care",
  },
  {
    title: "X-ray",
    description:
      "Digital dental X-rays for accurate diagnosis — fast, low-radiation, and highly detailed imaging.",
    category: "treatment",
    image: "/images/services/18_xray.webp",
    tag: "Digital Imaging",
  },

];

const categoryConfig = {
  speciality: {
    accent: "from-apex-cobalt to-apex-cobalt-light",
    glow: "group-hover:shadow-[0_16px_48px_rgba(160,120,40,0.22)]",
    overlayFrom: "from-apex-cobalt/80",
    borderHover: "hover:border-apex-cobalt/30",
  },
  treatment: {
    accent: "from-apex-cyan to-apex-cobalt-light",
    glow: "group-hover:shadow-[0_16px_48px_rgba(14,165,233,0.20)]",
    overlayFrom: "from-apex-cyan/80",
    borderHover: "hover:border-apex-cyan/30",
  },
};

interface ServiceCardProps {
  svc: Service;
  animDelay?: string;
}

function bookService(serviceTitle: string) {
  // Store the selected service so AppointmentCTA can pick it up
  sessionStorage.setItem("selectedService", serviceTitle);
  // Dispatch a custom event so the form reacts immediately without a page reload
  window.dispatchEvent(new CustomEvent("serviceSelected", { detail: serviceTitle }));
  // Smooth scroll to appointment
  const el = document.getElementById("appointment");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function ServiceCard({ svc, animDelay = "0ms" }: ServiceCardProps) {
  const cfg = categoryConfig[svc.category];
  return (
    <div
      className={`group bg-white rounded-[22px] border border-apex-border overflow-hidden flex flex-col h-full transition-all duration-300 ${cfg.borderHover} ${cfg.glow} hover:-translate-y-2`}
      style={{ animationDelay: animDelay }}
    >
      {/* Image */}
      <div className="relative h-[200px] overflow-hidden flex-shrink-0">
        <img
          src={svc.image}
          alt={svc.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
        <div
          className={`absolute inset-0 bg-gradient-to-br ${cfg.overlayFrom} to-transparent opacity-0 group-hover:opacity-25 transition-opacity duration-300`}
        />
        <div className="absolute bottom-3 left-3">
          <span className="text-[10px] font-normal text-white/90 bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/20">
            {svc.tag}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <div
          className={`h-[2px] w-10 rounded-full bg-gradient-to-r ${cfg.accent} mb-4 transition-all duration-300 group-hover:w-16`}
        />
        <h3 className="font-display text-[17px] font-medium text-apex-navy group-hover:text-apex-cobalt transition-colors leading-tight mb-2">
          {svc.title}
        </h3>
        <p className="text-sm text-apex-muted leading-relaxed flex-1 mb-5">
          {svc.description}
        </p>
        <button
          onClick={() => bookService(svc.title)}
          className="inline-flex items-center gap-1.5 text-sm font-normal text-apex-cobalt group-hover:text-apex-cyan transition-colors mt-auto"
        >
          Book this service
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
        </button>
      </div>
    </div>
  );
}

export function ServicesSection() {
  const { ref, display } = useCountUp(2, 2, "+");
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="services"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FAF7F0 0%, #ffffff 55%)" }}
    >
      {/* Decorative blobs */}
      <div className="absolute bottom-0 left-0 w-[480px] h-[280px] bg-apex-green/5 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-24 right-0 w-[320px] h-[320px] bg-apex-cobalt/4 blur-3xl pointer-events-none rounded-full" />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6">

        {/* ── Header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <ScrollReveal variant="fade-right" distance={32} duration={0.6} start="top 92%" className="lg:max-w-[600px]">
            <SectionLabel icon={Stethoscope} text="Our Services" />
            <h2 className="font-display text-[2rem] lg:text-[2.7rem] font-medium text-apex-navy leading-[1.08] tracking-[-0.03em] mt-5">
              Complete care —{" "}
              <span className="text-gradient">16 services</span>
              <br className="hidden sm:block" />
              {" "}under one roof
            </h2>
            <p className="text-base text-apex-muted leading-relaxed mt-4 max-w-[480px]">
              From preventive check-ups to advanced oral surgery — the full spectrum of dental
              care at Gokul Road, Hubli.
            </p>
          </ScrollReveal>

          {/* Count bubble */}
          <ScrollReveal variant="scale-up" delay={0.08} duration={0.5} start="top 92%" className="flex-shrink-0">
            <div className="bg-white rounded-2xl border border-apex-border shadow-card px-6 py-5 text-center min-w-[150px]">
              <div ref={ref} className="number-display text-[42px] text-gradient">
                {display}
              </div>
              <div className="text-xs text-apex-muted mt-1.5 font-normal">years of experience</div>
            </div>
          </ScrollReveal>
        </div>

        {/* ── First 6 cards — always visible ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 6).map((svc, i) => (
            <ScrollReveal key={svc.title} variant="scale-up" delay={0.04 + i * 0.04} duration={0.5} start="top 95%">
              <ServiceCard svc={svc} />
            </ScrollReveal>
          ))}
        </div>

        {/* ── Remaining cards — collapse to true zero height ── */}
        <div
          style={{
            overflow: "hidden",
            maxHeight: expanded ? "2000px" : "0px",
            opacity: expanded ? 1 : 0,
            transition: "max-height 0.6s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.4s ease",
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {services.slice(6).map((svc, i) => (
              <div
                key={svc.title}
                style={{
                  transform: expanded ? "translateY(0)" : "translateY(16px)",
                  transition: `transform 0.45s ease ${i * 70}ms`,
                  pointerEvents: expanded ? "auto" : "none",
                }}
              >
                <ServiceCard svc={svc} animDelay={`${i * 70}ms`} />
              </div>
            ))}
          </div>
        </div>

        {/* ── Toggle button ── */}
        <div className="mt-8 flex justify-center">
          <button
            id="view-all-services-btn"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border-2 border-apex-cobalt text-apex-cobalt font-normal text-sm hover:bg-apex-cobalt hover:text-white transition-all duration-200 group"
          >
            {expanded ? (
              <>
                <ChevronUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                Show Less
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                View all services
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

