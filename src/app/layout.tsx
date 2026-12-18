import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { MotionProvider } from "@/components/motion";
import { ColorThemeProvider } from "@/components/theme";
import { PortfolioProvider, Copy } from "@/components/portfolio-provider";
import { PublicShell } from "@/components/public-shell";
import { getSnapshot } from "@/lib/portfolio-store";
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
export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getSnapshot();
  return {
    metadataBase,
    alternates: { canonical: "/" },
    title: {
      default: data.settings.siteTitle,
      template: "%s | " + data.profile.name,
    },
    description: data.settings.siteDescription,
    authors: [{ name: data.profile.name }],
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: data.profile.name,
      title: data.settings.siteTitle,
      description: data.settings.siteDescription,
    },
    twitter: { card: "summary_large_image" },
  };
}
export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { data } = await getSnapshot();
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={geist.variable + " " + space.variable + " " + mono.variable}
    >
      <body id="top">
        <ColorThemeProvider defaultTheme={data.settings.defaultTheme}>
          <MotionProvider>
            <PortfolioProvider data={data}>
              <a className="skip-link" href="#main">
                <Copy text="Skip to content" />
              </a>
              <PublicShell>{children}</PublicShell>
            </PortfolioProvider>
          </MotionProvider>
        </ColorThemeProvider>
      </body>
    </html>
  );
}
