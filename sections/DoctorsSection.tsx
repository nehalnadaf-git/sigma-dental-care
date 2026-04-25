"use client";

import { Phone, Mail, Users, ShieldCheck, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionLabel } from "@/components/SectionLabel";

/* ─── Data ───────────────────────────────────────────────────── */
const DOCTORS = [
  {
    name: "Dr. Mohammed Shafi Lohar",
    initials: "MS",
    credentials: ["B.D.S.", "F.A.G.E."],
    title: "Consultant Dental Surgeon",
    subtitle: null,
    phone: "97401 95137",
    tel: "9740195137",
    email: "dt.shafiroyal@gmail.com",
    image: "/images/profile-specialist.webp",
    headerFrom: "#1B3A8C",
    headerTo: "#2554CC",
    accentColor: "#3B6EF0",
    accentLight: "rgba(59,110,240,0.10)",
    credBg: "rgba(255,255,255,0.18)",
  },
  {
    name: "Dr. Mohammed Zaki Lohar",
    initials: "MZ",
    credentials: ["B.D.S.", "M.D.S."],
    title: "Oral Maxillo-facial Surgeon & Implantologist",
    subtitle: "Conventional & Basal Implantologist",
    phone: "72046 15486",
    tel: "7204615486",
    email: "zakiloharomfs@gmail.com",
    image: "/images/profile-doctor-2.webp",
    headerFrom: "#0A1628",
    headerTo: "#1B3A8C",
    accentColor: "#0EA5E9",
    accentLight: "rgba(14,165,233,0.10)",
    credBg: "rgba(255,255,255,0.14)",
  },
] as const;

/* ─── Card ───────────────────────────────────────────────────── */
function DoctorCard({ doc }: { doc: (typeof DOCTORS)[number] }) {
  return (
    <div
      className="flex flex-col h-full rounded-[24px] border border-apex-border/50 overflow-hidden bg-white hover:-translate-y-1 transition-all duration-400"
      style={{
        boxShadow: "0 8px 40px rgba(27,58,140,0.10), 0 1px 4px rgba(0,0,0,0.04)",
      }}
    >
      {/* ── Gradient header ── */}
      <div
        className="relative px-7 py-8 overflow-hidden flex-shrink-0"
        style={{
          background: `linear-gradient(150deg, ${doc.headerFrom} 0%, ${doc.headerTo} 100%)`,
        }}
      >
        {/* Decorative blobs */}
        <div className="absolute -top-14 -right-14 w-52 h-52 rounded-full bg-white/[0.05] pointer-events-none" />
        <div className="absolute top-6 right-8 w-20 h-20 rounded-full bg-white/[0.04] pointer-events-none" />
        <div className="absolute inset-0 dot-pattern opacity-[0.13] pointer-events-none" />

        {/* Verified label */}
        <div className="relative flex items-center gap-1.5 mb-5">
          <ShieldCheck className="w-4 h-4 text-white/50 flex-shrink-0" />
          <span className="text-[10px] font-normal text-white/60 uppercase tracking-[0.20em]">
            Verified Specialist
          </span>
        </div>

        {/* Avatar + name + credentials */}
        <div className="relative flex items-center gap-5">
          {/* Avatar */}
          <div
            className="w-[80px] h-[80px] rounded-[18px] border-2 border-white/25 overflow-hidden flex-shrink-0"
            style={{
              background: "rgba(255,255,255,0.12)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.28)",
            }}
          >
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
                  parent.innerHTML = `<span class="w-full h-full flex items-center justify-center text-white font-display text-2xl font-medium">${doc.initials}</span>`;
                }
              }}
            />
          </div>

          <div className="min-w-0 flex flex-col gap-2.5">
            <h3 className="font-display text-[1.15rem] font-medium text-white leading-[1.2] tracking-[-0.01em]">
              {doc.name}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {doc.credentials.map((c) => (
                <span
                  key={c}
                  className="px-2.5 py-0.5 text-[11px] font-normal text-white/90 rounded-lg border border-white/20"
                  style={{ background: doc.credBg }}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Thin accent rule ── */}
      <div
        className="h-[2px] flex-shrink-0"
        style={{
          background: `linear-gradient(90deg, ${doc.headerFrom}, ${doc.accentColor}, transparent)`,
        }}
      />

      {/* ── Body ── */}
      <div className="flex flex-col flex-1 px-7 py-6 gap-6">

        {/* Title block */}
        <div className="flex flex-col gap-1">
          <p
            className="text-[15px] font-medium leading-snug"
            style={{ color: doc.accentColor }}
          >
            {doc.title}
          </p>
          {doc.subtitle && (
            <p className="text-[13px] text-apex-muted leading-snug">
              {doc.subtitle}
            </p>
          )}
        </div>

        {/* Divider */}
        <div className="h-px bg-apex-border/50" />

        {/* Contact */}
        <div className="flex flex-col gap-4">
          {/* Phone */}
          <a
            href={`tel:${doc.tel}`}
            className="flex items-center gap-3.5 group/p"
          >
            <div
              className="w-10 h-10 rounded-[14px] flex items-center justify-center flex-shrink-0 group-hover/p:scale-110 transition-transform duration-200"
              style={{ background: doc.accentLight }}
            >
              <Phone className="w-4 h-4" style={{ color: doc.accentColor }} />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] font-normal text-apex-muted uppercase tracking-[0.14em] leading-none mb-0.5">
                Phone
              </span>
              <span
                className="text-[15px] font-medium tracking-wide group-hover/p:opacity-70 transition-opacity"
                style={{ color: doc.accentColor }}
              >
                {doc.phone}
              </span>
            </div>
          </a>

          {/* Email */}
          <a
            href={`mailto:${doc.email}`}
            className="flex items-center gap-3.5 group/e"
          >
            <div className="w-10 h-10 rounded-[14px] bg-apex-pearl flex items-center justify-center flex-shrink-0 group-hover/e:scale-110 transition-transform duration-200">
              <Mail className="w-4 h-4 text-apex-muted" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] font-normal text-apex-muted uppercase tracking-[0.14em] leading-none mb-0.5">
                Email
              </span>
              <span className="text-[13.5px] text-apex-slate group-hover/e:text-apex-cobalt transition-colors break-all leading-tight">
                {doc.email}
              </span>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── Section ────────────────────────────────────────────────── */
export function DoctorsSection() {
  return (
    <section
      id="doctors"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg,#EFF6FF 0%,#F0FDF4 100%)" }}
    >
      <div className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-apex-cobalt/5 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 dot-pattern opacity-[0.16] pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6">

        {/* ── Header ── */}
        <ScrollReveal variant="fade-up" duration={0.55} start="top 90%" className="text-center max-w-[560px] mx-auto mb-12 lg:mb-16">
          <SectionLabel icon={Users} text="Our Specialists" />
          <h2 className="font-display text-[2rem] lg:text-[2.7rem] font-medium text-apex-navy leading-[1.06] tracking-[-0.03em] mt-4">
            Expert doctors,{" "}
            <span className="text-gradient">exceptional care</span>
          </h2>
          <p className="text-base text-apex-muted leading-relaxed mt-4 max-w-[440px] mx-auto">
            Our certified dental specialists bring decades of experience in general
            dentistry, implantology, and maxillo-facial surgery.
          </p>
        </ScrollReveal>

        {/* ── Cards — equal height via items-stretch ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {DOCTORS.map((doc, i) => (
            <ScrollReveal
              key={doc.name}
              variant={i === 0 ? "fade-right" : "fade-left"}
              delay={0.1 + i * 0.1}
              duration={0.6}
              distance={36}
              start="top 92%"
              className="h-full"
            >
              <DoctorCard doc={doc} />
            </ScrollReveal>
          ))}
        </div>

        {/* ── Location strip ── */}
        <ScrollReveal variant="scale-up" delay={0.3} duration={0.5} start="top 95%" className="mt-10">
          <div
            className="rounded-[20px] border border-apex-border/50 bg-white px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            style={{ boxShadow: "0 4px 20px rgba(27,58,140,0.06)" }}
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-apex-pearl border border-apex-border flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin className="w-4 h-4 text-apex-cobalt" />
              </div>
              <div>
                <p className="text-[10px] font-normal uppercase tracking-[0.15em] text-apex-muted mb-0.5">
                  Also available at
                </p>
                <p className="text-[13.5px] font-medium text-apex-navy leading-tight">
                  Royal Dental Clinic &amp; Implant Centre
                </p>
                <p className="text-[12px] text-apex-muted mt-0.5">
                  F-25-26, 1st Floor, Royal Touch Complex, Ganeshpeth Cross, Hubli - 20
                </p>
              </div>
            </div>
            <a
              href="tel:9740195137"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-normal text-white rounded-full flex-shrink-0 transition-all duration-200 hover:scale-[1.03]"
              style={{
                background: "linear-gradient(135deg,#1B3A8C,#2554CC)",
                boxShadow: "0 4px 16px rgba(27,58,140,0.32)",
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

