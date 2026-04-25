"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Phone, MapPin, Mail, Clock, MessageCircle, Calendar } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionLabel } from "@/components/SectionLabel";

const services = [
  "Dental Implants",
  "Facial Trauma",
  "Cleft Treatment",
  "Oral Cancer Treatment",
  "Root Canal Treatment",
  "Orthodontic Treatment",
  "Fixed Partial Denture",
  "Laser Dentistry",
  "Scaling & Polishing",
  "Minor Oral Surgery",
  "Tooth Reshaping",
  "General Check-up",
];

const contactItems = [
  {
    icon: MapPin,
    title: "Clinic Address",
    content: (
      <>
        <p className="text-sm font-normal text-apex-navy">Apex Dental Clinic &amp; Implant Center</p>
        <p className="text-sm text-apex-muted mt-0.5 leading-relaxed">
          Gadagkar Complex, Opp. Azad Colony,<br />
          Sulla Road, Keshwapur, Hubli — Karnataka
        </p>
      </>
    ),
    iconGradient: "bg-cobalt-gradient",
    iconShadow: "shadow-button",
  },
  {
    icon: Clock,
    title: "Clinic Hours",
    content: (
      <>
        <p className="text-sm font-normal text-apex-navy">Mon – Sat: 9:00 AM – 8:00 PM</p>
        <p className="text-xs text-apex-muted mt-0.5">Sunday: By appointment only</p>
      </>
    ),
    iconGradient: "bg-green-gradient",
    iconShadow: "shadow-green",
  },
  {
    icon: Mail,
    title: "Email Support",
    content: (
      <div className="flex flex-col gap-1.5">
        <a href="mailto:zakiloharomfs@gmail.com" className="text-sm font-normal text-apex-cyan hover:text-apex-cobalt transition-colors break-all">
          zakiloharomfs@gmail.com
        </a>
        <a href="mailto:dt.shafiroyal@gmail.com" className="text-sm font-normal text-apex-cyan hover:text-apex-cobalt transition-colors break-all">
          dt.shafiroyal@gmail.com
        </a>
      </div>
    ),
    iconGradient: "bg-cyan-gradient",
    iconShadow: "shadow-cyan",
  },
];

export function AppointmentCTA() {
  const [formData, setFormData] = useState({ name: "", phone: "", service: "", message: "" });

  // Listen for service selection from service cards
  useEffect(() => {
    // Check sessionStorage on mount (for direct link navigation)
    const stored = sessionStorage.getItem("selectedService");
    if (stored) {
      setFormData((p) => ({ ...p, service: stored }));
      sessionStorage.removeItem("selectedService");
    }

    // Listen for real-time custom event (same-page click)
    const onServiceSelected = (e: Event) => {
      const serviceTitle = (e as CustomEvent<string>).detail;
      setFormData((p) => ({ ...p, service: serviceTitle }));
    };
    window.addEventListener("serviceSelected", onServiceSelected);
    return () => window.removeEventListener("serviceSelected", onServiceSelected);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    const { name, phone, service, message } = formData;

    // Basic validation
    if (!name.trim() || !phone.trim()) {
      alert("Please fill in your full name and phone number before booking.");
      return;
    }

    // Build a clean, professional pre-filled WhatsApp message — no emojis
    const lines = [
      "APPOINTMENT REQUEST",
      "------------------------------",
      `Full Name    : ${name.trim()}`,
      `Phone Number : ${phone.trim()}`,
      `Service      : ${service || "Not specified"}`,
      message.trim() ? `Message      : ${message.trim()}` : "",
      "------------------------------",
      "Clinic       : Apex Dental Clinic & Implant Center",
      "Location     : Keshwapur, Hubli, Karnataka",
    ].filter(Boolean).join("\n");

    const encoded = encodeURIComponent(lines);
    // Dr. Mohammed Shafi Lohar's WhatsApp number
    window.open(`https://wa.me/919740195137?text=${encoded}`, "_blank", "noopener,noreferrer");
  };

  const fieldClass = "w-full px-4 py-3.5 bg-apex-pearl border border-apex-border rounded-xl text-sm text-apex-slate placeholder:text-apex-muted/70 focus:outline-none focus:ring-2 focus:ring-apex-cobalt/20 focus:border-apex-cobalt focus:bg-white transition-all duration-200";

  return (
    <section
      id="appointment"
      className="py-20 lg:py-28 pb-28 md:pb-20 lg:pb-28 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #EFF6FF 0%, #ffffff 100%)" }}
    >
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-apex-cyan/6 blur-3xl pointer-events-none translate-x-1/3 translate-y-1/3" />
      <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6">

        {/* Header */}
        <div className="text-center max-w-[600px] mx-auto mb-14">
          <ScrollReveal variant="fade-up" duration={0.55} start="top 92%">
            <SectionLabel icon={Calendar} text="Book Appointment" />
            <h2 className="font-display text-[2rem] lg:text-[2.7rem] font-medium text-apex-navy leading-[1.08] tracking-[-0.03em] mt-5">
              Your confident smile{" "}
              <span className="text-gradient">starts here</span>
            </h2>
            <p className="text-base text-apex-muted leading-relaxed mt-4">
              Schedule your consultation at Apex Dental Clinic &amp; Implant Center, Keshwapur,
              Hubli. Our team will create a plan designed just for you.
            </p>
          </ScrollReveal>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">

          {/* ── Form ── */}
          <ScrollReveal variant="fade-right" distance={36} duration={0.65} start="top 92%" className="lg:w-[56%]">
            <div className="bg-white rounded-[24px] border border-apex-border shadow-card p-7 sm:p-8 relative overflow-hidden">
              {/* 3-color accent top */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-apex-cobalt via-apex-cyan to-apex-green rounded-t-[24px]" />

              <h3 className="font-display text-xl font-medium text-apex-navy mb-6 mt-1">
                Fill in your details
              </h3>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="appt-name" className="block text-[11px] font-normal text-apex-slate mb-2 uppercase tracking-[0.14em]">
                      Full Name
                    </label>
                    <input
                      id="appt-name" name="name" type="text"
                      placeholder="Your full name"
                      value={formData.name} onChange={handleChange}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="appt-phone" className="block text-[11px] font-normal text-apex-slate mb-2 uppercase tracking-[0.14em]">
                      Phone Number
                    </label>
                    <input
                      id="appt-phone" name="phone" type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone} onChange={handleChange}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="appt-service" className="block text-[11px] font-normal text-apex-slate mb-2 uppercase tracking-[0.14em]">
                    Service Required
                  </label>
                  <select
                    id="appt-service" name="service"
                    value={formData.service} onChange={handleChange}
                    className={fieldClass + " appearance-none cursor-pointer"}
                  >
                    <option value="">Select a service…</option>
                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="appt-message" className="block text-[11px] font-normal text-apex-slate mb-2 uppercase tracking-[0.14em]">
                    Message{" "}
                    <span className="text-apex-muted normal-case font-normal tracking-normal">(optional)</span>
                  </label>
                  <textarea
                    id="appt-message" name="message" rows={3}
                    placeholder="Any specific concerns or questions…"
                    value={formData.message} onChange={handleChange}
                    className={fieldClass + " resize-none"}
                  />
                </div>

                 <div className="pt-2">
                   <button
                     type="button"
                     id="appt-submit-btn"
                     onClick={handleSubmit}
                     className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-cobalt-gradient text-white text-[15px] font-normal rounded-full shadow-button hover:shadow-glow hover:scale-[1.01] transition-all duration-200 group"
                   >
                     Book Appointment
                     <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                   </button>
                 </div>
              </form>
            </div>
          </ScrollReveal>

          {/* ── Contact Info ── */}
          <ScrollReveal variant="fade-left" distance={36} delay={0.08} duration={0.65} start="top 92%" className="lg:w-[44%]">
            <div className="space-y-4 h-full flex flex-col">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="bg-white rounded-[18px] border border-apex-border shadow-xs p-5 flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-2xl ${item.iconGradient} ${item.iconShadow} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] font-normal uppercase tracking-[0.16em] text-apex-muted mb-1.5">{item.title}</p>
                      {item.content}
                    </div>
                  </div>
                );
              })}

              {/* Phone numbers card */}
              <div className="bg-white rounded-[18px] border border-apex-border shadow-xs p-5 flex-1">
                <p className="text-[10px] font-normal uppercase tracking-[0.16em] text-apex-muted mb-4">Contact Numbers</p>
                <div className="space-y-3">
                  {[
                    { name: "Dr. Mohammed Shafi Lohar", phone: "97401 95137", tel: "9740195137", gradient: "bg-cobalt-gradient" },
                    { name: "Dr. Mohammed Zaki Lohar",  phone: "72046 15486", tel: "7204615486", gradient: "bg-dark-gradient" },
                  ].map((d) => (
                    <div key={d.tel} className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl ${d.gradient} flex items-center justify-center flex-shrink-0 shadow-button`}>
                        <Phone className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-[11px] text-apex-muted">{d.name}</p>
                        <a href={`tel:${d.tel}`} className="text-sm font-normal text-apex-navy hover:text-apex-cobalt transition-colors">
                          {d.phone}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

