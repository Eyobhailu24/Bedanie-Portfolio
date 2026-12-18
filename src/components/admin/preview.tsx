"use client";
import { useEffect, useState } from "react";
import { portfolioSchema, type PortfolioContent } from "@/lib/portfolio-schema";
import { PortfolioProvider } from "@/components/portfolio-provider";
import { PublicShell } from "@/components/public-shell";
import PortfolioHome from "@/components/portfolio-home";
export function AdminPreview({ initial }: { initial: PortfolioContent }) {
  const [data, setData] = useState(initial);
  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (
        event.origin !== location.origin ||
        event.source !== window.parent ||
        event.data?.type !== "portfolio-preview"
      )
        return;
      const parsed = portfolioSchema.safeParse(event.data.content);
      if (parsed.success) setData(parsed.data);
    };
    window.addEventListener("message", receive);
    window.parent.postMessage(
      { type: "portfolio-preview-ready" },
      location.origin,
    );
    return () => window.removeEventListener("message", receive);
  }, []);
  return (
    <PortfolioProvider data={data}>
      <PublicShell preview>
        <PortfolioHome />
      </PublicShell>
    </PortfolioProvider>
  );
}
