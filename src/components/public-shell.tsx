"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { usePortfolio } from "@/components/portfolio-provider";
export function PublicShell({
  children,
  preview = false,
}: {
  children: ReactNode;
  preview?: boolean;
}) {
  const pathname = usePathname();
  const { content } = usePortfolio();
  if (pathname.startsWith("/admin") && !preview) return children;
  return (
    <>
      {content.settings.showHeader && <Header />}
      {children}
      {content.settings.showFooter && <Footer />}
    </>
  );
}
