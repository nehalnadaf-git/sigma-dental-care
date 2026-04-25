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
      "Conventional & Basal Implantology — permanent, natural-looking tooth replacements planned with 3D precision by our certified implantologist.",
    category: "speciality",
    image: "/images/services/01_dental_implants.webp",
    tag: "3D Precision Planning",
  },
  {
    title: "Facial Trauma",
    description:
      "Expert surgical management of facial injuries including fractures, lacerations and complex soft tissue trauma.",
    category: "speciality",
    image: "/images/services/02_facial_trauma.webp",
    tag: "Emergency Care",
  },
  {
    title: "Cleft Treatment",
    description:
      "Comprehensive cleft lip and palate care — surgical correction and long-term functional rehabilitation.",
    category: "speciality",
    image: "/images/services/03_cleft_treatment.webp",
    tag: "Lifelong Rehabilitation",
  },
  {
    title: "Oral Cancer Treatment",
    description:
      "Early detection, biopsy, and complete management of oral cancers and pre-malignant lesions.",
    category: "speciality",
    image: "/images/services/04_oral_cancer.webp",
    tag: "Early Detection",
  },
  {
    title: "Root Canal Treatment",
    description:
      "Painless RCT using modern rotary instruments — save your natural tooth and eliminate infection fast.",
    category: "treatment",
    image: "/images/services/05_root_canal.webp",
    tag: "Painless Procedure",
  },
  {
    title: "Orthodontic Treatment",
    description:
      "Metal braces, ceramic braces, and aligner therapy to correct misalignment for all ages.",
    category: "treatment",
    image: "/images/services/06_orthodontics.webp",
    tag: "Braces & Aligners",
  },
  {
    title: "Fixed Partial Denture",
    description:
      "High-quality dental bridges (FPD) that restore function and aesthetics seamlessly.",
    category: "treatment",
    image: "/images/services/07_fpd_bridge.webp",
    tag: "Aesthetic Restoration",
  },
  {
    title: "Laser Dentistry",
    description:
      "Minimally invasive laser procedures for gum treatment, decay removal, and soft-tissue surgery.",
    category: "treatment",
    image: "/images/services/08_laser_dentistry.webp",
    tag: "Minimally Invasive",
  },
  {
    title: "Scaling & Polishing",
    description:
      "Professional deep cleaning to remove plaque, calculus and stains for healthier gums.",
    category: "treatment",
    image: "/images/services/09_scaling_polishing.webp",
    tag: "Preventive Care",
  },
  {
    title: "Minor Oral Surgery",
    description:
      "Tooth extractions, cyst removal, and minor surgical procedures in a comfortable, safe setting.",
    category: "treatment",
    image: "/images/services/10_minor_oral_surgery.webp",
    tag: "Safe & Comfortable",
  },
];

const categoryConfig = {
  speciality: {
    accent: "from-apex-cobalt to-apex-cobalt-light",
    glow: "group-hover:shadow-[0_16px_48px_rgba(27,58,140,0.22)]",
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
  const { ref, display } = useCountUp(13, 2, "+");
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="services"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #F0F5FF 0%, #ffffff 55%)" }}
    >
      {/* Decorative blobs */}
      <div className="absolute bottom-0 left-0 w-[480px] h-[280px] bg-apex-green/5 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-24 right-0 w-[320px] h-[320px] bg-apex-cobalt/4 blur-3xl pointer-events-none rounded-full" />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6">

        {/* ── Header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <ScrollReveal variant="fade-right" distance={32} duration={0.6} start="top 88%" className="lg:max-w-[600px]">
            <SectionLabel icon={Stethoscope} text="Our Services" />
            <h2 className="font-display text-[2rem] lg:text-[2.7rem] font-medium text-apex-navy leading-[1.08] tracking-[-0.03em] mt-5">
              Complete care —{" "}
              <span className="text-gradient">10 specialities</span>
              <br className="hidden sm:block" />
              {" "}under one roof
            </h2>
            <p className="text-base text-apex-muted leading-relaxed mt-4 max-w-[480px]">
              From preventive dentistry to advanced oral surgery — the full spectrum of dental
              care at Keshwapur, Hubli.
            </p>
          </ScrollReveal>

          {/* Count bubble */}
          <ScrollReveal variant="scale-up" delay={0.12} duration={0.5} start="top 88%" className="flex-shrink-0">
            <div className="bg-white rounded-2xl border border-apex-border shadow-card px-6 py-5 text-center min-w-[150px]">
              <div ref={ref} className="number-display text-[42px] text-gradient">
                {display}
              </div>
              <div className="text-xs text-apex-muted mt-1.5 font-normal">years of experience</div>
            </div>
          </ScrollReveal>
        </div>

        {/* ── Unified single grid — all 10 cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* First 6 — always visible */}
          {services.slice(0, 6).map((svc, i) => (
            <ScrollReveal key={svc.title} variant="scale-up" delay={0.05 + i * 0.05} duration={0.55} start="top 92%">
              <ServiceCard svc={svc} />
            </ScrollReveal>
          ))}

          {/* Last 4 — animate in/out inline within the same grid */}
          {services.slice(6).map((svc, i) => (
            <div
              key={svc.title}
              style={{
                overflow: "hidden",
                maxHeight: expanded ? "600px" : "0px",
                opacity: expanded ? 1 : 0,
                transform: expanded ? "translateY(0)" : "translateY(16px)",
                transition: `max-height 0.55s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 70}ms, opacity 0.45s ease ${i * 70}ms, transform 0.45s ease ${i * 70}ms`,
                pointerEvents: expanded ? "auto" : "none",
              }}
            >
              <ServiceCard svc={svc} animDelay={`${i * 70}ms`} />
            </div>
          ))}
        </div>

        {/* ── Toggle button ── */}
        <div className="mt-10 flex justify-center">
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

