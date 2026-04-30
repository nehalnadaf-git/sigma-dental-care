"use client";

import { Phone, Mail, Users, ShieldCheck, MapPin, Star, Award, Stethoscope } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionLabel } from "@/components/SectionLabel";

/* ─── Data ───────────────────────────────────────────────────── */
const DOCTOR = {
  name: "Dr. Naumaan Mujawar",
  initials: "NM",
  credentials: ["B.D.S."],
  title: "Consultant Dental Surgeon",
  subtitle: "Maxillofacial Prosthetics · Minimal Invasive Dentistry",
  bio: "Dr. Naumaan Mujawar is a dedicated dental surgeon with over 2 years of expertise, delivering precision dental care with a patient-first philosophy. Specialising in advanced implantology, laser dentistry, and cosmetic procedures, he combines clinical excellence with a warm, pain-free approach that puts every patient at ease.",
  phone: "77602 82507",
  tel: "07760282507",
  email: "sigmadental@gmail.com",
  image: "/images/doc.webp",
  specialties: [
    { icon: Stethoscope, label: "Dental Implants" },
    { icon: Award,       label: "Laser Dentistry" },
    { icon: Star,        label: "Cosmetic Dentistry" },
    { icon: ShieldCheck, label: "Minimal Invasive" },
  ],

  headerFrom: "#8B6520",
  headerTo:   "#C9A84C",
  accentColor: "#A07828",
  accentLight: "rgba(160,120,40,0.10)",
};

/* ─── Section ────────────────────────────────────────────────── */
export function DoctorsSection() {
  const doc = DOCTOR;

  return (
    <section
      id="doctors"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg,#FAF7F0 0%,#FEF9E7 100%)" }}
    >
      {/* Decorative blobs */}
      <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] rounded-full bg-apex-cobalt/5 blur-3xl pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-[400px] h-[400px] rounded-full bg-apex-cyan/4 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 dot-pattern opacity-[0.16] pointer-events-none" />

      <div className="relative max-w-[1100px] mx-auto px-5 sm:px-6">

        {/* ── Header ── */}
        <ScrollReveal variant="fade-up" duration={0.55} start="top 90%" className="text-center max-w-[560px] mx-auto mb-12 lg:mb-16">
          <SectionLabel icon={Users} text="Our Specialist" />
          <h2 className="font-display text-[2rem] lg:text-[2.7rem] font-medium text-apex-navy leading-[1.06] tracking-[-0.03em] mt-4">
            Expert doctor,{" "}
            <span className="text-gradient">exceptional care</span>
          </h2>
        </ScrollReveal>

        {/* ── Main Card ── */}
        <ScrollReveal variant="scale-up" delay={0.1} duration={0.7} start="top 90%">
          <div
            className="rounded-[28px] overflow-hidden border border-apex-border/60 bg-white"
            style={{ boxShadow: "0 20px 80px rgba(160,120,40,0.14), 0 2px 12px rgba(0,0,0,0.05)" }}
          >
            <div className="flex flex-col lg:flex-row">

              {/* ── LEFT: Photo Panel ── */}
              <div
                className="relative lg:w-[38%] flex-shrink-0 overflow-hidden"
                style={{
                  background: `linear-gradient(150deg, ${doc.headerFrom} 0%, ${doc.headerTo} 100%)`,
                  minHeight: "360px",
                }}
              >
                {/* Decorative blobs inside panel */}
                <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/[0.07] pointer-events-none" />
                <div className="absolute bottom-0 -left-10 w-48 h-48 rounded-full bg-black/[0.08] pointer-events-none" />
                <div className="absolute inset-0 dot-pattern opacity-[0.15] pointer-events-none" />

                {/* Verified badge */}
                <div className="absolute top-5 left-5 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20">
                  <ShieldCheck className="w-3.5 h-3.5 text-white/80" />
                  <span className="text-[10px] font-normal text-white/80 uppercase tracking-[0.18em]">Verified Specialist</span>
                </div>

                {/* Doctor photo — bottom-anchored so face always shows */}
                <div className="absolute inset-0 flex items-end justify-center">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    onError={(e) => {
                      const el = e.target as HTMLImageElement;
                      el.style.display = "none";
                      const parent = el.parentElement;
                      if (parent) {
                        parent.innerHTML = `<span class="absolute inset-0 flex items-center justify-center text-white font-display text-6xl font-medium opacity-30">${doc.initials}</span>`;
                      }
                    }}
                  />
                  {/* Gradient fade at bottom for seamless blend into content */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
                    style={{ background: "linear-gradient(to top, rgba(139,101,32,0.55), transparent)" }}
                  />
                </div>

                {/* Name overlay at bottom of photo panel */}
                <div className="absolute bottom-0 left-0 right-0 px-6 pb-6 z-10">
                  <h3 className="font-display text-[1.35rem] lg:text-[1.5rem] font-medium text-white leading-tight tracking-[-0.01em] drop-shadow-lg">
                    {doc.name}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {doc.credentials.map((c) => (
                      <span
                        key={c}
                        className="px-2.5 py-0.5 text-[11px] font-normal text-white/90 rounded-lg border border-white/25 bg-white/15 backdrop-blur-sm"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── RIGHT: Details Panel ── */}
              <div className="flex flex-col flex-1 p-7 sm:p-8 lg:p-10">

                {/* Title + subtitle */}
                <div className="mb-6">
                  <p className="text-[11px] font-normal uppercase tracking-[0.18em] text-apex-muted mb-1.5">
                    Dental Specialist · Sigma Dental Care
                  </p>
                  <p className="text-[17px] lg:text-[18px] font-medium text-apex-navy leading-snug" style={{ color: doc.accentColor }}>
                    {doc.title}
                  </p>
                  <p className="text-[13px] text-apex-muted mt-1 leading-relaxed">{doc.subtitle}</p>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-apex-border via-apex-cobalt/20 to-transparent mb-6" />

                {/* Bio */}
                <p className="text-[14px] text-apex-slate leading-[1.8] mb-7">
                  {doc.bio}
                </p>



                {/* Specialties chips */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {doc.specialties.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[12px] font-normal"
                      style={{
                        borderColor: "rgba(160,120,40,0.25)",
                        background: "rgba(160,120,40,0.06)",
                        color: doc.accentColor,
                      }}
                    >
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      {label}
                    </div>
                  ))}
                </div>



              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* ── Location strip ── */}
        <ScrollReveal variant="fade-up" delay={0.25} duration={0.5} start="top 95%" className="mt-6">
          <div
            className="rounded-[20px] border border-apex-border/50 bg-white px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            style={{ boxShadow: "0 4px 20px rgba(160,120,40,0.07)" }}
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-apex-pearl border border-apex-border flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin className="w-4 h-4 text-apex-cobalt" />
              </div>
              <div>
                <p className="text-[10px] font-normal uppercase tracking-[0.15em] text-apex-muted mb-0.5">
                  Clinic Location
                </p>
                <p className="text-[13.5px] font-medium text-apex-navy leading-tight">
                  Sigma Dental Care
                </p>
                <p className="text-[12px] text-apex-muted mt-0.5">
                  Siddhipriya Arcade, Opp. RSS Bhavan, Heggeri Colony, Gokul Road, Hubli — 580030
                </p>
              </div>
            </div>
            <a
              href="tel:07760282507"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-normal text-white rounded-full flex-shrink-0 transition-all duration-200 hover:scale-[1.03]"
              style={{
                background: "linear-gradient(135deg,#8B6520,#C9A84C)",
                boxShadow: "0 4px 16px rgba(160,120,40,0.32)",
              }}
            >
              <Phone className="w-3.5 h-3.5" />
              Call Now
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
