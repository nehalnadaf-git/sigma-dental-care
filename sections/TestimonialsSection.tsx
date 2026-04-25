"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { SectionLabel } from "@/components/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────
   Data
───────────────────────────────────────── */
type Category = "All" | "Aesthetic" | "Orthodontics" | "Implants";

interface Testimonial {
  id: number;
  category: Category;
  name: string;
  location: string;
  rating: number;
  title: string;
  whatWeDid: string[];
  beforeImg: string;
  afterImg: string;
  beforeLabel: string;
  afterLabel: string;
  treatmentDuration: string;
  caption: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    category: "Aesthetic",
    name: "Priya Sharma",
    location: "",
    rating: 5,
    title: "Full Mouth Rehabilitation — A Complete Smile Restored",
    whatWeDid: [
      "Full mouth examination & digital X-rays",
      "Root canal treatments across multiple teeth",
      "Full-coverage ceramic crowns on all affected teeth",
      "Gum health restoration & final polish",
    ],
    beforeImg: "/images/testimonials/Before 1.webp",
    afterImg: "/images/testimonials/After 1.webp",
    beforeLabel: "Before",
    afterLabel: "After",
    treatmentDuration: "Comprehensive Care",
    caption: "Case Study 01 — Full Mouth Rehabilitation",
  },
  {
    id: 2,
    category: "Orthodontics",
    name: "Rohan Mehta",
    location: "",
    rating: 5,
    title: "Crooked to Confident — My Orthodontic Transformation",
    whatWeDid: [
      "Comprehensive orthodontic assessment & X-rays",
      "Fixed braces with precision bracket placement",
      "Regular adjustments & progress monitoring",
      "Retention protocol & long-term follow-up",
    ],
    beforeImg: "/images/testimonials/Before 2.webp",
    afterImg: "/images/testimonials/After 2.webp",
    beforeLabel: "Before",
    afterLabel: "After",
    treatmentDuration: "Advanced Alignment",
    caption: "Case Study 02 — Orthodontic Braces",
  },
];

const CATEGORIES: Category[] = ["All", "Aesthetic", "Orthodontics", "Implants"];

/* ─────────────────────────────────────────
   Before/After Slider
───────────────────────────────────────── */
function BeforeAfterSlider({
  beforeImg,
  afterImg,
  beforeLabel,
  afterLabel,
}: Pick<Testimonial, "beforeImg" | "afterImg" | "beforeLabel" | "afterLabel">) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const getPos = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return 50;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    return Math.max(2, Math.min(98, raw));
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  useEffect(() => {
    const onMove = (e: MouseEvent) => { if (!isDragging) return; setSliderPos(getPos(e.clientX)); };
    const onUp = () => setIsDragging(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
  }, [isDragging, getPos]);

  const onTouchStart = () => setIsDragging(true);
  useEffect(() => {
    const onMove = (e: TouchEvent) => { if (!isDragging) return; setSliderPos(getPos(e.touches[0].clientX)); };
    const onEnd = () => setIsDragging(false);
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onEnd);
    return () => { window.removeEventListener("touchmove", onMove); window.removeEventListener("touchend", onEnd); };
  }, [isDragging, getPos]);

  const onContainerClick = (e: React.MouseEvent) => setSliderPos(getPos(e.clientX));

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-2xl select-none cursor-col-resize"
      style={{ aspectRatio: "4/3" }}
      onClick={onContainerClick}
      aria-label="Before and after comparison slider"
    >
      {/* Before image — full base */}
      <img src={beforeImg} alt={beforeLabel} className="absolute inset-0 w-full h-full object-cover" draggable={false} />

      {/* After image — revealed from right */}
      <img
        src={afterImg}
        alt={afterLabel}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
        draggable={false}
      />

      {/* Before label */}
      <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-normal uppercase tracking-widest bg-black/50 text-white rounded-md backdrop-blur-sm">
        {beforeLabel}
      </span>

      {/* After label */}
      <span
        className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-normal uppercase tracking-widest rounded-md backdrop-blur-sm transition-opacity duration-200"
        style={{ background: "rgba(27,58,140,0.80)", color: "#fff", opacity: sliderPos < 85 ? 1 : 0 }}
      >
        {afterLabel}
      </span>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] pointer-events-none"
        style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
      />

      {/* Handle */}
      <div
        className="absolute top-1/2 flex items-center justify-center w-11 h-11 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.25)] border-2 border-white cursor-col-resize z-10 transition-transform duration-150"
        style={{ left: `${sliderPos}%`, transform: `translate(-50%, -50%) scale(${isDragging ? 1.12 : 1})` }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onClick={(e) => e.stopPropagation()}
      >
        <ChevronLeft className="w-3.5 h-3.5 text-apex-cobalt" />
        <ChevronRight className="w-3.5 h-3.5 text-apex-cobalt" />
      </div>

      {/* Drag hint */}
      <div className={`absolute inset-0 flex items-end justify-center pb-4 pointer-events-none transition-opacity duration-500 ${isDragging || sliderPos !== 50 ? "opacity-0" : "opacity-100"}`}>
        <span className="px-3 py-1.5 text-[10px] font-normal uppercase tracking-widest text-white bg-black/40 rounded-full backdrop-blur-sm">
          Drag to compare
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Main Section
───────────────────────────────────────── */
export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const current = TESTIMONIALS[activeIndex] ?? TESTIMONIALS[0];
  const total = TESTIMONIALS.length;

  const handlePrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const handleNext = () => setActiveIndex((i) => (i + 1) % total);

  // GSAP entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      [
        { el: headerRef.current, delay: 0 },
        { el: contentRef.current, delay: 0.2 },
      ].forEach(({ el, delay }) => {
        gsap.fromTo(el, { opacity: 0, y: 36 }, {
          opacity: 1, y: 0, duration: 0.75, delay, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Animate on swap
  useEffect(() => {
    if (!contentRef.current) return;
    gsap.fromTo(contentRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.38, ease: "power2.out" });
  }, [activeIndex]);

  if (!current) return null;

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #EFF6FF 0%, #FFFFFF 45%, #F0F5FF 100%)" }}
    >
      {/* Blobs */}
      <div className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full bg-apex-cobalt/4 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-[420px] h-[420px] rounded-full bg-apex-cyan/5 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 dot-pattern opacity-[0.15] pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6">

        {/* ── Header ── */}
        <div ref={headerRef} className="text-center mb-10" style={{ opacity: 0 }}>
          <div className="flex justify-center mb-4">
            <SectionLabel icon={MessageSquare} text="Patient Transformations" />
          </div>
          <h2 className="font-display text-[2rem] lg:text-[2.7rem] font-medium text-apex-navy leading-[1.08] tracking-[-0.03em] mt-2">
            Real smiles,{" "}
            <span className="text-gradient">real results</span>
          </h2>
          <p className="text-apex-muted text-base lg:text-[17px] leading-relaxed mt-4 max-w-[500px] mx-auto">
            Discover how our patients' lives changed with personalised dental care — shown through stunning before & after comparisons.
          </p>
        </div>



        {/* ── Main Card ── */}
        <div
          ref={contentRef}
          className="bg-white rounded-[28px] border border-apex-border/60 overflow-hidden"
          style={{ opacity: 0, boxShadow: "0 8px 48px rgba(27,58,140,0.10), 0 2px 12px rgba(0,0,0,0.05)" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[44%_56%]">

            {/* ── LEFT: Details Panel ── */}
            <div className="p-6 sm:p-8 lg:p-10 flex flex-col border-b lg:border-b-0 lg:border-r border-apex-border/40">

              {/* Title */}
              <h3 className="font-display text-[1.25rem] lg:text-[1.4rem] font-medium text-apex-navy leading-[1.22] tracking-[-0.02em] mb-6">
                {current.title}
              </h3>

              {/* What we did */}
              <div className="flex-1 mb-6">
                <p className="text-[10px] font-normal uppercase tracking-widest text-apex-muted mb-3">
                  Treatment Included
                </p>
                <ul className="space-y-2.5">
                  {current.whatWeDid.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-apex-green flex-shrink-0 mt-0.5" />
                      <span className="text-[13.5px] text-apex-slate leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer: patient info + duration */}
              <div className="flex items-center justify-between gap-3 pt-5 border-t border-apex-border/40">
                <div>
                  <p className="text-[11px] text-apex-muted">Verified Result</p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-apex-pearl rounded-full border border-apex-border/50">
                  <Clock className="w-3 h-3 text-apex-cobalt/60" />
                  <span className="text-[11px] text-apex-slate">{current.treatmentDuration}</span>
                </div>
              </div>
            </div>

            {/* ── RIGHT: Slider Panel ── */}
            <div className="p-6 sm:p-8 lg:p-10 flex flex-col bg-gradient-to-br from-apex-pearl/30 to-white">

              {/* Nav bar */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-[10px] font-normal uppercase tracking-widest text-apex-muted mb-0.5">
                    Before & After
                  </p>
                  <p className="text-xs text-apex-slate/70">Drag the handle to compare</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-apex-cobalt tabular-nums font-normal">
                    {String(activeIndex + 1).padStart(2, "0")}
                    <span className="text-apex-border mx-1">/</span>
                    {String(total).padStart(2, "0")}
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={handlePrev}
                      disabled={total <= 1}
                      aria-label="Previous testimonial"
                      className="group w-9 h-9 rounded-xl bg-white border border-apex-border flex items-center justify-center text-apex-slate hover:border-apex-cobalt hover:text-apex-cobalt hover:shadow-sm transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                    </button>
                    <button
                      onClick={handleNext}
                      disabled={total <= 1}
                      aria-label="Next testimonial"
                      className="group w-9 h-9 rounded-xl bg-apex-cobalt border border-apex-cobalt flex items-center justify-center text-white hover:bg-apex-cobalt-mid hover:shadow-button transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Slider */}
              <BeforeAfterSlider
                key={`${current.id}-${activeIndex}`}
                beforeImg={current.beforeImg}
                afterImg={current.afterImg}
                beforeLabel={current.beforeLabel}
                afterLabel={current.afterLabel}
              />

              {/* Caption + dots */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <p className="text-[11px] text-apex-muted leading-snug">{current.caption}</p>
                <div className="flex gap-1.5 flex-shrink-0">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIndex(i)}
                      aria-label={`Go to testimonial ${i + 1}`}
                      className={`rounded-full transition-all duration-300 ${
                        i === activeIndex ? "w-5 h-2 bg-apex-cobalt" : "w-2 h-2 bg-apex-border hover:bg-apex-cobalt/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

