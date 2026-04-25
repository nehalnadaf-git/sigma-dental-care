"use client";

import { useState, useEffect, useRef } from "react";
import { Images, Camera, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionLabel } from "@/components/SectionLabel";

/* ─── Data ───────────────────────────────────────────────────── */
interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

const IMAGES: GalleryImage[] = [
  {
    src: "/images/clinic/treatment-room-new.webp",
    alt: "Apex Dental Clinic main treatment room",
    caption: "Main Treatment Room",
  },
  {
    src: "/images/clinic/treatment-room-2-new.webp",
    alt: "Modern dental treatment suite",
    caption: "Treatment Suite 2",
  },
  {
    src: "/images/clinic/treatment-room-3.webp",
    alt: "Fully equipped dental treatment room",
    caption: "Treatment Suite 3",
  },
  {
    src: "/images/clinic/2021-12-03.webp",
    alt: "Apex Dental Clinic entrance and reception area",
    caption: "Clinic Entrance & Reception",
  },
  {
    src: "/images/clinic/2021-12-03 (1).webp",
    alt: "Doctor credentials and professional certificates",
    caption: "Certifications & Awards",
  },
];

/* ─── Mobile Vertical Accordion (16:9 expanded) ─────────────── */
function MobileAccordion({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedH, setExpandedH] = useState(210);

  useEffect(() => {
    const calc = () => {
      if (containerRef.current) {
        setExpandedH(Math.round(containerRef.current.offsetWidth * 9 / 16));
      }
    };
    calc();
    const ro = new ResizeObserver(calc);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const COLLAPSED_H = 90;

  return (
    <div ref={containerRef} className="flex flex-col gap-2 w-full">
      {images.map((img, i) => {
        const isActive = active === i;
        return (
          <div
            key={img.src}
            className="relative overflow-hidden rounded-[18px] w-full cursor-pointer"
            style={{
              height: isActive ? `${expandedH}px` : `${COLLAPSED_H}px`,
              transition: "height 0.52s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.3s ease",
              boxShadow: isActive
                ? "0 12px 40px rgba(15,31,75,0.25)"
                : "0 2px 10px rgba(15,31,75,0.10)",
              flexShrink: 0,
            }}
            onClick={() => setActive(i)}
            role="button"
            tabIndex={0}
            aria-label={`Expand ${img.caption}`}
            onKeyDown={(e) => e.key === "Enter" && setActive(i)}
          >
            {/* Image */}
            <img
              src={img.src}
              alt={img.alt}
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                transition: "transform 0.6s ease",
                transform: isActive ? "scale(1.04)" : "scale(1)",
              }}
              loading="lazy"
            />

            {/* Base gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            {/* Active cobalt tint */}
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to top,rgba(27,58,140,0.45),transparent)",
                opacity: isActive ? 1 : 0,
                transition: "opacity 0.4s ease",
              }}
            />

            {/* Caption — slides up when active */}
            <div
              className="absolute bottom-0 left-0 right-0 px-4 pb-4"
              style={{
                opacity: isActive ? 1 : 0,
                transform: isActive ? "translateY(0)" : "translateY(10px)",
                transition: "opacity 0.35s ease, transform 0.35s ease",
              }}
            >
              <p className="text-white text-[14px] font-medium leading-tight drop-shadow-lg">
                {img.caption}
              </p>
            </div>

            {/* Collapsed horizontal label */}
            <div
              className="absolute inset-0 flex items-center justify-start px-4"
              style={{
                opacity: !isActive ? 0.85 : 0,
                transition: "opacity 0.3s ease",
              }}
            >
              <span className="text-white/80 text-[10px] uppercase tracking-[0.15em] font-normal whitespace-nowrap">
                {img.caption}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Desktop Accordion Strip ────────────────────────────────── */
function AccordionGallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div
      className="flex items-stretch gap-2.5 w-full"
      style={{ height: "420px" }}
      onMouseLeave={() => setActive(null)}
    >
      {images.map((img, i) => {
        const isActive = active === i;
        const hasActive = active !== null;
        return (
          <div
            key={i}
            className="relative overflow-hidden rounded-[20px]"
            style={{
              flex: isActive ? "4 0 0%" : hasActive ? "0.6 0 0%" : "1 0 0%",
              transition: "flex 0.55s cubic-bezier(0.25,0.46,0.45,0.94)",
              minWidth: 0,
              boxShadow: isActive
                ? "0 12px 48px rgba(15,31,75,0.28)"
                : "0 4px 16px rgba(15,31,75,0.12)",
            }}
            onMouseEnter={() => setActive(i)}
          >
            {/* Image */}
            <img
              src={img.src}
              alt={img.alt}
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                transition: "transform 0.7s ease",
                transform: isActive ? "scale(1.04)" : "scale(1)",
              }}
              loading="lazy"
            />

            {/* Base dark gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

            {/* Hover cobalt tint */}
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to top,rgba(27,58,140,0.5),transparent)",
                opacity: isActive ? 1 : 0,
                transition: "opacity 0.4s ease",
              }}
            />

            {/* Caption — slides up when active */}
            <div
              className="absolute bottom-0 left-0 right-0 px-5 pb-5"
              style={{
                opacity: isActive ? 1 : 0,
                transform: isActive ? "translateY(0)" : "translateY(10px)",
                transition: "opacity 0.4s ease, transform 0.4s ease",
              }}
            >
              <p className="text-white text-base font-medium leading-tight drop-shadow-lg whitespace-nowrap overflow-hidden text-ellipsis">
                {img.caption}
              </p>
              <p className="text-white/60 text-[12px] mt-0.5 whitespace-nowrap">
                Apex Dental Clinic · Hubli
              </p>
            </div>

            {/* Vertical label when collapsed */}
            <div
              className="absolute inset-0 flex items-end justify-center pb-5"
              style={{
                opacity: hasActive && !isActive ? 0.8 : 0,
                transition: "opacity 0.3s ease",
              }}
            >
              <span
                className="text-white/70 text-[10px] uppercase tracking-[0.16em] font-normal"
                style={{
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                  whiteSpace: "nowrap",
                }}
              >
                {img.caption}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Main Section ───────────────────────────────────────────── */
export function GallerySection() {
  return (
    <section id="gallery" className="py-20 lg:py-28 relative overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full bg-apex-pearl/70 blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-apex-cyan/5 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 dot-pattern opacity-[0.15] pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">

        {/* ── Header ── */}
        <ScrollReveal variant="fade-up" duration={0.55} start="top 90%" className="text-center max-w-[600px] mx-auto mb-10 lg:mb-14">
          <SectionLabel icon={Images} text="Inside Our Clinic" />
          <h2 className="font-display text-[2rem] lg:text-[2.75rem] font-medium text-apex-navy leading-[1.06] tracking-[-0.03em] mt-4">
            A closer look at{" "}
            <span className="text-gradient">Apex Dental</span>
          </h2>
          <p className="text-[15px] sm:text-base text-apex-muted leading-relaxed mt-4 max-w-[460px] mx-auto">
            Step inside our state-of-the-art treatment rooms, welcoming reception, and see
            the credentials that define our excellence.
          </p>
        </ScrollReveal>

        {/* ── Mobile: vertical accordion ── */}
        <ScrollReveal variant="fade-up" delay={0.12} duration={0.6} start="top 92%" className="lg:hidden">
          <MobileAccordion images={IMAGES} />
        </ScrollReveal>

        {/* ── Desktop: horizontal accordion ── */}
        <ScrollReveal variant="scale-up" delay={0.12} duration={0.65} start="top 88%" className="hidden lg:block">
          <AccordionGallery images={IMAGES} />
        </ScrollReveal>

        {/* ── Footer strip ── */}
        <ScrollReveal variant="fade-up" delay={0.2} duration={0.45} start="top 96%" className="mt-6 lg:mt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-sm text-apex-muted">
            <Camera className="w-4 h-4 text-apex-cobalt flex-shrink-0" />
            {IMAGES.length} real photos from inside Apex Dental Clinic
          </span>
          <span className="inline-flex items-center gap-2 text-[11px] font-normal text-apex-cobalt bg-apex-pearl px-4 py-2 rounded-full border border-apex-border">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            Keshwapur, Sulla Road, Hubli
          </span>
        </ScrollReveal>
      </div>
    </section>
  );
}

