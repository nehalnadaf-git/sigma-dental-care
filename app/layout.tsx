import type { Metadata, Viewport } from "next";
import { Inter, Outfit, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/providers/LenisProvider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Apex Dental Clinic & Implant Center | Keshwapur, Hubli",
  description:
    "Apex Dental Clinic & Implant Center in Keshwapur, Hubli offers premium dental care including implants, laser dentistry, RCT, orthodontics, facial trauma, and oral surgery. Expert care by Dr. Mohammed Shafi Lohar & Dr. Mohammed Zaki Lohar.",
  keywords:
    "dental clinic hubli, dental implants hubli, apex dental clinic, keshwapur dentist, oral surgeon hubli, laser dentistry, RCT hubli, braces hubli",
  icons: {
    icon: [
      { url: "/favicon.ico", rel: "shortcut icon" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
  openGraph: {
    title: "Apex Dental Clinic & Implant Center — Keshwapur, Hubli",
    description:
      "Premier dental care in Hubli. Specialising in implants, laser dentistry, orthodontics & oral surgery. Accepting new patients.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Dental Clinic & Implant Center — Hubli",
    description:
      "Advanced dental care in Keshwapur, Hubli. Implants, Laser Dentistry, Braces & more.",
  },
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#1B3A8C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} ${pinyonScript.variable}`}>
      <head>
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Apex Dental" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
