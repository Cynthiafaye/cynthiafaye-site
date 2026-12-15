import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-body", display: "swap" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.cynthiafaye.com'),
  title: "Cynthia Faye | The Gift — Psychic Medium & Spiritual Coach",
  description:
    "Experience a luxury psychic reading with Cynthia Faye. More than 45 years of experience. Diamond, Signature, and Crossover readings available. Serving Santa Rosa Beach, Destin, and Panama City Beach, FL.",
  keywords: "psychic reading, medium, spiritual coach, Santa Rosa Beach FL, Destin, Panama City Beach, Cynthia Faye",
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
      <body className="noise-overlay">{children}</body>
    </html>
  );
}
