import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";
import { siteJsonLd } from "./lib/seo";

const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-body", display: "swap" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.cynthiafaye.com'),
  title: "Cynthia Faye | The Gift — Psychic Medium in Santa Rosa Beach, 30A & Destin, FL",
  description:
    "Cynthia Faye, “The Gift,” is a psychic medium and spiritual coach in Santa Rosa Beach on 30A with more than 45 years of experience. Luxury Diamond, Signature and Crossover readings in person, by phone or Zoom. Serving Destin, Panama City Beach and the Emerald Coast.",
  keywords: ["best psychic Santa Rosa Beach", "psychic 30A", "psychic medium Destin", "psychic Panama City Beach", "Emerald Coast psychic", "psychic reading near me", "medium near me", "psychic medium Florida", "connect with loved ones who passed", "psychic party 30A", "spiritual coach", "Cynthia Faye", "Cynthia Faye The Gift", "Candy Fortunes", "30A bachelorette party", "30A events", "bachelorette party ideas Destin", "psychic party", "girls trip 30A"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Cynthia Faye | The Gift — Psychic Medium & Spiritual Coach",
    description: "Experience a luxury psychic reading with Cynthia Faye. More than 45 years of experience.",
    type: "website",
    siteName: "Cynthia Faye",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${display.variable} ${body.variable} ${script.variable}`}>
      <body className="noise-overlay">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
      </body>
    </html>
  );
}
