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
    question: "Where is Sigma Dental Care located in Hubli?",
    answer: "Sigma Dental Care by Dr. Naumaan is located at Siddhipriya Arcade, Ground Floor, Opp. RSS Bhavan, Heggeri Colony, Gokul Road, Hubballi, Karnataka 580030. It is easily accessible from Tolankere and nearby areas.",
  },
  {
    question: "How can I book an appointment at Sigma Dental Care?",
    answer: "You can book an appointment by calling Dr. Naumaan at 07760282507 or by using the contact form on this website. Walk-ins are also welcome at Siddhipriya Arcade, Gokul Road, Hubballi.",
  },
  {
    question: "What are the clinic hours at Sigma Dental Care?",
    answer: "The clinic is open 7 days a week from 10:00 AM to 2:00 PM and again from 4:00 PM to 9:00 PM. This includes Sundays, making it convenient for patients with busy schedules.",
  },
  {
    question: "Do I need an appointment before visiting?",
    answer: "Yes, it is recommended to book an appointment before visiting Sigma Dental Care to avoid waiting. You can call 07760282507 to schedule your visit.",
  },
  {
    question: "What dental services does Sigma Dental Care offer?",
    answer: "Sigma Dental Care offers a comprehensive range of services including Root Canal Treatment (RCT), dental implants, orthodontics (braces), teeth whitening, veneers & crowns, dentures & bridges, oral surgery, paediatric dentistry, scaling & polishing, X-ray, and more.",
  },
  {
    question: "How often should I visit the dentist for a check-up?",
    answer: "We recommend a professional dental check-up and cleaning every 6 months for optimal oral health. Patients undergoing orthodontic treatment or with specific gum conditions may need more frequent visits.",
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
              Common questions about our services, booking, and treatments at
              Sigma Dental Care, Gokul Road, Hubli.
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

