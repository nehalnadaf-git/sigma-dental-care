/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './sections/**/*.{js,ts,jsx,tsx}',
    './providers/**/*.{js,ts,jsx,tsx}',
    './hooks/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // ── Sigma Dental Brand Palette — Black & Gold ───────
        // Primary gold tones (replace apex-cobalt family)
        "apex-cobalt":       "#A07828",   // rich antique gold — CTAs, primary accent
        "apex-cobalt-mid":   "#C9A84C",   // bright warm gold — hover states
        "apex-cobalt-light": "#E8C97E",   // pale champagne — light accents
        // Secondary accent (replace cyan)
        "apex-cyan":         "#D4AF37",   // classic gold — badges, highlights
        "apex-cyan-light":   "#FBF3DC",   // very pale gold — tinted backgrounds
        // Tertiary accent (replace green)
        "apex-green":        "#B8960B",   // deep antique gold — success states
        "apex-green-light":  "#FEF9E7",   // pale warm white
        // Dark tones (obsidian)
        "apex-navy":         "#0D0D0D",   // near-black obsidian — headlines
        "apex-pearl":        "#FAF7F0",   // warm cream — section backgrounds
        "apex-slate":        "#2C2820",   // dark warm charcoal — body text
        "apex-muted":        "#7A6F62",   // warm taupe — secondary text
        "apex-border":       "#E8DFC8",   // warm gold-tinted border
        "apex-white":        "#FFFFFF",
        cream:               "#FAF7F0",
        navy:                "#0D0D0D",
        "accent-blue":       "#A07828",
        "accent-dark":       "#C9A84C",
        "text-primary":      "#2C2820",
        "text-secondary":    "#7A6F62",
        "border-grey":       "#E8DFC8",
        "light-blue":        "#FAF7F0",
        "light-grey":        "#F8F5EF",
      },
      fontFamily: {
        display: ["Outfit", "Inter", "system-ui", "sans-serif"],
        sans:    ["Inter", "system-ui", "sans-serif"],
        outfit:  ["Outfit", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl:   "calc(var(--radius) + 4px)",
        lg:   "var(--radius)",
        md:   "calc(var(--radius) - 2px)",
        sm:   "calc(var(--radius) - 4px)",
        xs:   "calc(var(--radius) - 6px)",
        card: "16px",
        "2xl": "20px",
        "3xl": "24px",
      },
      boxShadow: {
        xs:       "0 1px 2px 0 rgb(0 0 0 / 0.06)",
        card:     "0 4px 24px rgba(160,120,40,0.10)",
        elevated: "0 12px 48px rgba(160,120,40,0.22)",
        button:   "0 4px 20px rgba(160,120,40,0.42)",
        cyan:     "0 4px 20px rgba(201,168,76,0.45)",
        green:    "0 4px 16px rgba(184,150,11,0.38)",
        glow:     "0 0 48px rgba(201,168,76,0.30)",
        glass:    "0 8px 32px rgba(160,120,40,0.18), inset 0 1px 0 rgba(255,255,255,0.20)",
      },
      backgroundImage: {
        "cobalt-gradient":  "linear-gradient(135deg, #8B6520 0%, #C9A84C 100%)",
        "cyan-gradient":    "linear-gradient(135deg, #C9A84C 0%, #A07828 100%)",
        "green-gradient":   "linear-gradient(135deg, #8B6520 0%, #B8960B 100%)",
        "hero-gradient":    "linear-gradient(145deg, #FAF7F0 0%, #F5EDD8 55%, #FAF7F0 100%)",
        "section-gradient": "linear-gradient(180deg, #FAF7F0 0%, #FFFFFF 100%)",
        "card-gradient":    "linear-gradient(135deg, #FFFFFF 0%, #FAF7F0 100%)",
        "dark-gradient":    "linear-gradient(135deg, #0D0D0D 0%, #1A1410 60%, #2C2010 100%)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to:   { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to:   { height: "0" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%":     { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%":      { opacity: "0.85", transform: "scale(0.97)" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up":   "accordion-up 0.2s ease-out",
        "caret-blink":    "caret-blink 1.25s ease-out infinite",
        float:            "float 4s ease-in-out infinite",
        shimmer:          "shimmer 2.5s linear infinite",
        "pulse-soft":     "pulse-soft 3s ease-in-out infinite",
        "slide-up":       "slide-up 0.5s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
