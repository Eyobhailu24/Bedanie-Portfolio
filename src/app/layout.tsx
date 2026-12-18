import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MotionProvider } from "@/components/motion";
import { ColorThemeProvider } from "@/components/theme";
import { metadataBase } from "@/lib/site";
import "./globals.css";
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});
const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});
const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase,
  alternates: { canonical: "/" },
  title: {
    default: "Bedanie G. Bulty, PhD | Research & Data Science",
    template: "%s | Bedanie G. Bulty",
  },
  description:
    "Statistician, data scientist, researcher, and educator with 18+ years of experience. Connecting statistics, machine learning, and real-world discovery.",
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
    title: "Turning data into discovery.",
    description: "Statistics. Machine learning. Research with purpose.",
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={geist.variable + " " + space.variable + " " + mono.variable}
    >
      <body id="top">
        <ColorThemeProvider>
          <MotionProvider>
            <a className="skip-link" href="#main">
              Skip to content
            </a>
            <Header />
            {children}
            <Footer />
          </MotionProvider>
        </ColorThemeProvider>
      </body>
    </html>
  );
}
