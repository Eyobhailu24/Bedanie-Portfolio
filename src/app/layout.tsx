import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MotionProvider } from "@/components/motion";
import { metadataBase } from "@/lib/site";
import "./globals.css";
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase,
  alternates: { canonical: "/" },
  title: {
    default: "Bedanie G. Bulty, PhD — Statistics, Data Science & Research",
    template: "%s — Bedanie G. Bulty",
  },
  description:
    "Statistician, data scientist, researcher, and educator with 18+ years of experience. Exploring the intersection of statistics, machine learning, and real-world impact.",
  keywords: [
    "Bedanie Bulty",
    "statistician",
    "data scientist",
    "biostatistics",
    "spatial statistics",
    "machine learning",
    "Lincoln University",
  ],
  authors: [{ name: "Bedanie G. Bulty" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Bedanie G. Bulty",
    title: "Making sense of a complex world.",
    description: "Statistics. Data science. Research with purpose.",
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable + " " + instrument.variable}>
      <body id="top">
        <MotionProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Header />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
