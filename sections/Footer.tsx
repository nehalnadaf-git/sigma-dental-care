import { MessageCircle } from "lucide-react";

const navLinks = [
  { label: "About",        href: "#about"       },
  { label: "Gallery",      href: "#gallery"     },
  { label: "Services",     href: "#services"    },
  { label: "Our Doctors",  href: "#doctors"     },
  { label: "Testimonials", href: "#testimonials"},
  { label: "Contact",      href: "#appointment" },
];

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #071422 0%, #0B1D36 50%, #0F2850 100%)" }}
    >
      {/* ── 3-color top stripe ── */}
      <div className="h-[3px] w-full bg-gradient-to-r from-apex-cobalt via-apex-cyan to-apex-green" />

      {/* ── Ambient glow ── */}
      <div className="absolute top-10 left-16 w-[420px] h-[420px] rounded-full bg-apex-cyan/[0.04] blur-[100px] pointer-events-none" />

      {/* ══════════════════════════════════════
          TOP SECTION — tooth | nav | contact
      ══════════════════════════════════════ */}
      <div className="relative max-w-[1200px] mx-auto px-6 sm:px-8">

        {/* ── DESKTOP: 3-column ── */}
        <div className="hidden lg:grid lg:grid-cols-[42%_26%_32%] pt-16 pb-0">

          {/* Col 1 — Tooth: flush left edge */}
          <div className="flex items-end justify-start relative pb-0 -ml-6 xl:-ml-8">
            {/* Subtle glow under tooth */}
            <div className="absolute bottom-0 left-10 w-52 h-16 bg-apex-cyan/10 blur-3xl rounded-full pointer-events-none" />
            <img
              src="/images/tooth.webp"
              alt="3D dental tooth — Apex Dental Clinic"
              className="relative z-10 w-[260px] xl:w-[300px] select-none object-contain"
              draggable={false}
              loading="lazy"
              style={{
                filter: "drop-shadow(0 8px 60px rgba(14,165,233,0.22)) drop-shadow(0 2px 20px rgba(14,165,233,0.10))",
              }}
            />
          </div>

          {/* Col 2 — Nav links */}
          <div className="flex flex-col justify-center pt-16 pb-10">
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[17px] font-normal text-white/55 hover:text-apex-cyan transition-colors duration-200 tracking-[-0.01em]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Contact + social */}
          <div className="flex flex-col justify-between pt-16 pb-10">
            {/* Contact info */}
            <div className="space-y-4">
              <p className="text-sm text-apex-cyan/80 leading-relaxed max-w-[220px]">
                Gadagkar Complex, Opp. Azad Colony,<br />
                Sulla Road, Keshwapur,<br />
                Hubli — 580023, Karnataka
              </p>
              <a href="mailto:zakiloharomfs@gmail.com"
                className="block text-sm text-apex-cyan/80 hover:text-apex-cyan transition-colors">
                zakiloharomfs@gmail.com
              </a>
              <a href="mailto:dt.shafiroyal@gmail.com"
                className="block text-sm text-apex-cyan/80 hover:text-apex-cyan transition-colors">
                dt.shafiroyal@gmail.com
              </a>
              <div className="space-y-1.5">
                <a href="tel:9740195137"
                  className="block text-sm text-apex-cyan/80 hover:text-apex-cyan transition-colors">
                  +91 97401 95137
                </a>
                <a href="tel:7204615486"
                  className="block text-sm text-apex-cyan/80 hover:text-apex-cyan transition-colors">
                  +91 72046 15486
                </a>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-4 mt-10">
              {[MessageCircle].map((Icon, i) => (
                <a key={i} href="https://wa.me/919740195137" target="_blank" rel="noopener noreferrer"
                  className="text-white/30 hover:text-apex-cyan transition-colors duration-200">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── MOBILE: stacked ── */}
        <div className="flex flex-col lg:hidden pt-12 pb-6 space-y-10">

          {/* Nav links + Tooth Row */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <ul className="space-y-3.5">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}
                      className="text-[16px] font-normal text-white/55 hover:text-apex-cyan transition-colors duration-200">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tooth — Moved to right side, centered vertically with links */}
            <div className="relative flex-shrink-0">
              <div className="absolute bottom-4 right-4 w-32 h-8 bg-apex-cyan/10 blur-2xl rounded-full pointer-events-none" />
              <img
                src="/images/tooth.webp"
                alt="3D dental tooth"
                className="relative z-10 w-[160px] select-none"
                draggable={false}
                loading="lazy"
                style={{ filter: "drop-shadow(0 4px 36px rgba(14,165,233,0.22))" }}
              />
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <p className="text-sm text-apex-cyan/75 leading-relaxed">
              Gadagkar Complex, Opp. Azad Colony,<br />
              Sulla Road, Keshwapur, Hubli — 580023, Karnataka
            </p>
            <a href="mailto:zakiloharomfs@gmail.com"
              className="block text-sm text-apex-cyan/75 break-all">
              zakiloharomfs@gmail.com
            </a>
            <a href="tel:9740195137" className="block text-sm text-apex-cyan/75">+91 97401 95137</a>
            <a href="tel:7204615486" className="block text-sm text-apex-cyan/75">+91 72046 15486</a>

            {/* Social icons */}
            <div className="flex items-center gap-4 pt-2">
              {[MessageCircle].map((Icon, i) => (
                <a key={i} href="https://wa.me/919740195137" target="_blank" rel="noopener noreferrer" 
                   className="text-white/30 hover:text-apex-cyan transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          GIANT WORDMARK — ".Apex Dental."
      ══════════════════════════════════════ */}
      <div className="overflow-hidden relative">
        <h2
          className="font-display font-medium whitespace-nowrap select-none leading-none text-center"
          style={{
            fontSize: "clamp(13vw, 17vw, 21vw)",
            letterSpacing: "-0.04em",
            paddingTop: "0.1em",
            paddingBottom: "0.08em",
            color: "rgba(255, 255, 255, 1)",
          }}
        >
          .Apex Dental.
        </h2>
      </div>

      {/* ── Copyright bar ── */}
      <div className="pb-24 md:pb-0">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-xs text-white/20">
            © 2026 Apex Dental Clinic &amp; Implant Center. All Rights Reserved.
          </span>
          <span className="text-xs text-white/15">
            Keshwapur, Hubli — Karnataka
          </span>
        </div>
      </div>
    </footer>
  );
}
