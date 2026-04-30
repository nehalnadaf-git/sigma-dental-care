"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Star, PenLine, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionLabel } from "@/components/SectionLabel";

/* ─── Data ──────────────────────────────────────────────────── */
interface Review {
  name: string;
  initials: string;
  color: string;
  rating: number;
  time: string;
  text: string;
}

const REVIEWS: Review[] = [
  {
    name: "Azhar Churikhan",
    initials: "AC",
    color: "bg-apex-cobalt",
    rating: 5,
    time: "recently",
    text: "Recently visited Dr. Naumaan's Sigma Dental Care for a routine check-up and appreciated the professionalism, clinic environment, and overall patient care.",
  },
  {
    name: "Hubballi Squad",
    initials: "HS",
    color: "bg-apex-cyan",
    rating: 5,
    time: "recently",
    text: "One of the best dental clinics in the city. Highly recommended. Praised the advanced machines, quality treatment standards, and modern clinic setup.",
  },
  {
    name: "Jawaad Maniyar",
    initials: "JM",
    color: "bg-indigo-500",
    rating: 5,
    time: "recently",
    text: "I recently visited Dr. Naumaan's Sigma Dental Care and was thoroughly impressed with the exceptional service and care I received. The entire team, from the reception to the dental staff, were friendly, professional, and made me feel at ease.",
  },
  {
    name: "Aqsa Khan",
    initials: "AK",
    color: "bg-purple-500",
    rating: 5,
    time: "recently",
    text: "Dr. Naumaan's Sigma Dental Care provides excellent care with sterilised equipment, maintaining a clean and hygienic environment. Their high standard of care ensures a safe and comfortable experience.",
  },
  {
    name: "Naresh Illur",
    initials: "NI",
    color: "bg-teal-500",
    rating: 5,
    time: "recently",
    text: "Excellent service at this dental clinic. Dr. Naumaan Mujawar and his staff are professional, friendly, and caring. The clinic is clean and uses modern technology. My recent visit for root canal treatment and filling was quick, painless, and well-explained. Highly recommend for quality dental care!",
  },
  {
    name: "Chetana V Hiremath",
    initials: "CH",
    color: "bg-rose-500",
    rating: 5,
    time: "recently",
    text: "Dr. Naumaan did an excellent job with my root canal. The procedure was smooth and pain-free, and he made sure I was comfortable throughout. A great experience overall—highly recommended!",
  },
  {
    name: "Santosh Nargund",
    initials: "SN",
    color: "bg-apex-cobalt-mid",
    rating: 5,
    time: "recently",
    text: "Had a very good experience being treated by Dr. Naumaan. Appreciate his caring, delicate, and professional approach. If you're looking for a hygienic and well-equipped dental treatment facility, Sigma Dental Care is highly recommended.",
  },
  {
    name: "Dr. Rajesh Naik",
    initials: "RN",
    color: "bg-apex-green",
    rating: 5,
    time: "recently",
    text: "Visited for my routine check-up and root canal treatment. Clean and sterile environment, strict hygiene protocols, and the best guidance on oral hygiene and care.",
  },
  {
    name: "Nikhil Rati",
    initials: "NR",
    color: "bg-amber-500",
    rating: 5,
    time: "recently",
    text: "I recently underwent a filling procedure at the clinic, and I'm pleased to report there was no discomfort throughout. The clinic impresses with its extensive array of instruments and impeccable cleanliness standards.",
  },
  {
    name: "Biker RaghavD",
    initials: "BR",
    color: "bg-emerald-500",
    rating: 5,
    time: "recently",
    text: "Completed my periodic dental care. They have the right expertise with advanced machines, and the relaxing environment makes the dental experience calm and comfortable.",
  },
  {
    name: "Vishal Joshi",
    initials: "VJ",
    color: "bg-violet-500",
    rating: 5,
    time: "recently",
    text: "I had a root canal done for the second time and this was the best experience till date. They have a very well-equipped and sterile environment. Thank you for the wonderful treatment!",
  },
  {
    name: "Prajwal N",
    initials: "PN",
    color: "bg-apex-cobalt",
    rating: 5,
    time: "recently",
    text: "Dr. Naumaan has a very good team of experts and assistants. The clinic is very well managed and exceptionally clean and hygienic.",
  },
  {
    name: "Shanur Ali",
    initials: "SA",
    color: "bg-pink-500",
    rating: 5,
    time: "recently",
    text: "Best RCT and highest quality crown done here.",
  },
  {
    name: "Dr. Shanur Ali Allisahebanavar",
    initials: "SS",
    color: "bg-indigo-500",
    rating: 5,
    time: "recently",
    text: "Best dental clinic in Hubli.",
  },
  {
    name: "Shotgun X",
    initials: "SX",
    color: "bg-orange-500",
    rating: 5,
    time: "recently",
    text: "Great experience.",
  },
];

/* ─── Google G SVG ──────────────────────────────────────────── */
function GoogleG({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Google">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  );
}

/* ─── Single card ───────────────────────────────────────────── */
function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="bg-white rounded-[20px] border border-apex-border p-5 sm:p-6 flex flex-col gap-4 h-full shadow-card select-none">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className={`w-11 h-11 rounded-full ${review.color} flex items-center justify-center flex-shrink-0 shadow-sm`}>
          <span className="text-white text-[13px] font-normal leading-none">{review.initials}</span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-normal text-apex-navy leading-tight truncate">{review.name}</p>
          <p className="text-[11px] text-apex-muted mt-0.5">{review.time}</p>
        </div>
        <GoogleG className="w-5 h-5 flex-shrink-0" />
      </div>

      {/* Stars */}
      <div className="flex gap-0.5">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
        ))}
      </div>

      {/* Text */}
      <p className="text-[13.5px] text-apex-slate leading-relaxed flex-1">
        "{review.text}"
      </p>
    </div>
  );
}

/* ─── Slider ────────────────────────────────────────────────── */
function ReviewSlider() {
  const [current, setCurrent] = useState(0);
  const [perPage, setPerPage] = useState(3);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pausedRef = useRef(false);

  const total = REVIEWS.length;
  const maxIdx = Math.max(0, total - perPage);

  /* responsive perPage */
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      setPerPage(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  /* clamp current when perPage changes */
  useEffect(() => {
    setCurrent((c) => Math.min(c, Math.max(0, total - perPage)));
  }, [perPage, total]);

  const goTo = useCallback((idx: number) => {
    setCurrent(Math.max(0, Math.min(idx, total - perPage)));
  }, [total, perPage]);

  const prev = useCallback(() => goTo(current - 1), [current, goTo]);
  const next = useCallback(() => goTo(current + 1), [current, goTo]);

  /* autoplay */
  const startAuto = useCallback(() => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      if (!pausedRef.current) {
        setCurrent((c) => (c >= total - perPage ? 0 : c + 1));
      }
    }, 4000);
  }, [total, perPage]);

  useEffect(() => {
    startAuto();
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, [startAuto]);

  /* drag / swipe */
  const onDragStart = (clientX: number) => {
    setIsDragging(true);
    setDragStart(clientX);
    pausedRef.current = true;
  };
  const onDragEnd = (clientX: number) => {
    if (!isDragging) return;
    const diff = dragStart - clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    setIsDragging(false);
    setTimeout(() => { pausedRef.current = false; }, 600);
  };

  const pct = (100 / perPage) * current;

  /* dot groups — one dot per visible page */
  const pageCount = Math.ceil(total / perPage);
  const activePage = Math.floor(current / perPage);

  return (
    <div
      className="relative"
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { pausedRef.current = false; }}
    >
      {/* Track wrapper */}
      <div className="overflow-hidden rounded-[20px]">
        <div
          ref={trackRef}
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
          style={{ transform: `translateX(-${pct}%)` }}
          /* Mouse drag */
          onMouseDown={(e) => onDragStart(e.clientX)}
          onMouseUp={(e) => onDragEnd(e.clientX)}
          onMouseLeave={(e) => { if (isDragging) onDragEnd(e.clientX); }}
          /* Touch swipe */
          onTouchStart={(e) => onDragStart(e.touches[0].clientX)}
          onTouchEnd={(e) => onDragEnd(e.changedTouches[0].clientX)}
        >
          {REVIEWS.map((review, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-2.5"
              style={{ width: `${100 / perPage}%` }}
            >
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        disabled={current === 0}
        aria-label="Previous reviews"
        className="absolute -left-4 sm:-left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-apex-border shadow-card flex items-center justify-center text-apex-slate hover:text-apex-cobalt hover:border-apex-cobalt hover:shadow-elevated transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        disabled={current >= maxIdx}
        aria-label="Next reviews"
        className="absolute -right-4 sm:-right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-apex-border shadow-card flex items-center justify-center text-apex-slate hover:text-apex-cobalt hover:border-apex-cobalt hover:shadow-elevated transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dot indicators */}
      <div className="flex justify-center items-center gap-2 mt-7">
        {Array.from({ length: pageCount }).map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i * perPage)}
            aria-label={`Page ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === activePage
                ? "w-7 h-2.5 bg-apex-cobalt"
                : "w-2.5 h-2.5 bg-apex-border hover:bg-apex-cobalt/40"
            }`}
          />
        ))}
        <span className="ml-2 text-[11px] text-apex-muted tabular-nums">
          {current + 1}–{Math.min(current + perPage, total)} / {total}
        </span>
      </div>
    </div>
  );
}

/* ─── Section ───────────────────────────────────────────────── */
const GOOGLE_WRITE_URL =
  "https://www.google.com/maps/search/Sigma+Dental+Care+Naumaan+Hubli";

export function GoogleReviews() {
  return (
    <section
      id="google-reviews"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #FAF7F0 50%, #ffffff 100%)" }}
    >
      {/* Blobs */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-amber-400/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-apex-cobalt/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6">

        {/* ── Header ── */}
        <ScrollReveal variant="fade-up" duration={0.55} start="top 92%" className="text-center mb-12">
          <SectionLabel icon={Star} text="Google Reviews" />
          <h2 className="font-display text-[2rem] lg:text-[2.7rem] font-medium text-apex-navy leading-[1.06] tracking-[-0.03em] mt-5">
            What our patients{" "}
            <span className="text-gradient">are saying</span>
          </h2>
          <p className="text-base text-apex-muted leading-relaxed mt-4 max-w-[480px] mx-auto">
            Real reviews from real patients — directly from Google Maps. Unedited and unfiltered.
          </p>

          {/* Aggregate badge */}
          <div className="mt-6 inline-flex items-center gap-3 px-5 py-3 bg-white rounded-2xl border border-apex-border shadow-card">
            <img src="/sigma-dental-logo.webp" alt="Sigma Dental Care logo" className="w-7 h-7 object-contain flex-shrink-0" />
            <div className="flex items-center gap-2.5">
              <span className="text-2xl font-normal text-apex-navy leading-none">4.9</span>
              <div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-[11px] text-apex-muted mt-0.5">{REVIEWS.length} Google reviews</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* ── Slider ── */}
        <ScrollReveal variant="scale-up" delay={0.08} duration={0.55} start="top 92%" className="px-5 sm:px-6">
          <ReviewSlider />
        </ScrollReveal>

        {/* ── Write a Review CTA ── */}
        <ScrollReveal variant="scale-up" delay={0.1} duration={0.45} start="top 98%" className="mt-12 flex justify-center">
          <a
            href={GOOGLE_WRITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="google-write-review-btn"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-cobalt-gradient text-white font-normal text-sm rounded-full shadow-button hover:shadow-[0_6px_28px_rgba(160,120,40,0.44)] hover:scale-[1.02] transition-all duration-200 group"
          >
            <PenLine className="w-4 h-4" />
            Write a Review on Google
            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}

