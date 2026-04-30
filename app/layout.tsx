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
  title: "Sigma Dental Care by Dr. Naumaan | Gokul Road, Hubli",
  description:
    "Sigma Dental Care by Dr. Naumaan in Gokul Road, Hubli offers high-quality dental services including RCT, dental implants, orthodontics, oral surgery, teeth whitening, veneers & more. Rated 4.9 stars.",
  keywords:
    "sigma dental care hubli, dr naumaan dentist hubli, dental clinic gokul road hubli, RCT hubli, dental implants hubli, teeth whitening hubli, dental braces hubli, oral surgery hubli",
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", rel: "shortcut icon" },
      { url: "/favicon/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/favicon/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
  openGraph: {
    title: "Sigma Dental Care by Dr. Naumaan — Gokul Road, Hubli",
    description:
      "Premium dental care in Hubli. Specialising in RCT, implants, orthodontics, oral surgery & cosmetic dentistry. Accepting new patients.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sigma Dental Care by Dr. Naumaan — Hubli",
    description:
      "Advanced dental care in Gokul Road, Hubli. RCT, Implants, Braces, Teeth Whitening & more.",
  },
  alternates: {
    canonical: "/",
  },
  manifest: "/favicon/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0D0D0D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${outfit.variable} ${pinyonScript.variable}`}>
      <head>
        <link rel="icon" type="image/png" href="/favicon/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg" />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Sigma Dental" />
        <link rel="manifest" href="/favicon/site.webmanifest" />
      </head>
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
