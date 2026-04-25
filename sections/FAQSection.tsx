"use client";

import { ArrowRight, HelpCircle } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionLabel } from "@/components/SectionLabel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Does Apex Dental Clinic provide emergency dental services?",
    answer: "Yes, Apex Dental Clinic & Implant Center is known for providing timely, intensive care to patients. Please contact us directly to learn about our emergency services and how we can assist you in urgent situations.",
  },
  {
    question: "How can I book an appointment at Apex Dental Clinic?",
    answer: "You can book an appointment by calling Dr. Mohammed Shafi Lohar at 97401 95137 or Dr. Mohammed Zaki Lohar at 72046 15486. You may also use the contact form on this website. Walk-ins are also welcome at Gadagkar Complex, Sulla Road, Keshwapur, Hubli.",
  },
  {
    question: "Is Apex Dental Clinic a speciality dental centre?",
    answer: "Yes. Apex Dental Clinic & Implant Center is accredited for specialty treatments including Laser Dentistry, Dental Implantology, Oral & Maxillo-Facial Surgery, Cleft Treatment, and Orthodontics — making it a comprehensive speciality dental facility.",
  },
  {
    question: "What is Laser Dentistry and how does it benefit me?",
    answer: "Laser Dentistry uses advanced light-energy technology to perform dental procedures with minimal invasion. Benefits include reduced pain, faster healing, less bleeding, and greater precision — making treatments more comfortable and effective.",
  },
  {
    question: "What types of dental implants are available?",
    answer: "Dr. Mohammed Zaki Lohar specialises in both Conventional and Basal Implantology. We offer single-tooth implants, multiple implants, and full-arch restoration. Each case is individually planned for the best functional and aesthetic outcome.",
  },
  {
    question: "How often should I visit the dentist for a check-up?",
    answer: "We recommend a professional dental check-up and cleaning every 6 months for optimal oral health. Patients with specific conditions like gum disease or undergoing orthodontic treatment may need more frequent visits.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[350px] h-[350px] rounded-full bg-apex-pearl/80 blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/3" />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

          {/* Left — sticky label */}
          <ScrollReveal variant="fade-right" distance={32} duration={0.6} start="top 92%" className="lg:w-[34%] lg:sticky lg:top-[90px] lg:self-start">
            <SectionLabel icon={HelpCircle} text="FAQ" />
            <h2 className="font-display text-[2rem] lg:text-[2.5rem] font-medium text-apex-navy leading-[1.08] tracking-[-0.03em] mt-5 mb-4">
              Your questions,{" "}
              <span className="text-gradient">answered</span>
            </h2>
            <p className="text-base text-apex-muted leading-relaxed mb-8 max-w-[320px]">
              Common questions about our services, booking, and speciality treatments at
              Apex Dental Clinic, Hubli.
            </p>
            <a
              href="#appointment"
              className="inline-flex items-center gap-2 text-sm font-normal text-apex-cobalt hover:text-apex-cyan transition-colors group"
            >
              Ask us anything
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>


          </ScrollReveal>

          {/* Right — Accordion */}
          <div className="lg:w-[66%]">
            <ScrollReveal variant="fade-up" delay={0.08} duration={0.55} start="top 92%" staggerChildren stagger={0.05}>
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    className="bg-apex-pearl border border-apex-border rounded-[18px] px-6 data-[state=open]:bg-white data-[state=open]:border-apex-cobalt/30 data-[state=open]:shadow-card transition-all duration-300"
                  >
                    <AccordionTrigger className="text-left text-[15px] font-normal text-apex-navy hover:no-underline hover:text-apex-cobalt py-5 transition-colors leading-snug">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-apex-muted leading-relaxed pb-5">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

