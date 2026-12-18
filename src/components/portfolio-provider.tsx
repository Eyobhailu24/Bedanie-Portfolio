"use client";
import {
  createContext,
  useContext,
  type CSSProperties,
  type ReactNode,
} from "react";
import { translate, type PortfolioContent } from "@/lib/portfolio-schema";
const Context = createContext<{
  content: PortfolioContent;
  t: (text: string) => string;
} | null>(null);
export function PortfolioProvider({
  data,
  children,
}: {
  data: PortfolioContent;
  children: ReactNode;
}) {
  const scale = data.settings.textScale;
  const style = {
    "--brand-light": data.settings.lightAccent,
    "--brand-dark": data.settings.darkAccent,
    "--type-micro": 0.6875 * scale + "rem",
    "--type-caption": 0.75 * scale + "rem",
    "--type-label": 0.8125 * scale + "rem",
    "--type-small": 0.875 * scale + "rem",
    "--type-body": scale + "rem",
    "--font-display":
      data.settings.font === "geist"
        ? "var(--font-geist), Arial, sans-serif"
        : "var(--font-space), Arial, sans-serif",
  } as CSSProperties;
  return (
    <Context.Provider
      value={{ content: data, t: (text) => translate(data, text) }}
    >
      <div className="portfolio-root" style={style}>
        {children}
      </div>
    </Context.Provider>
  );
}
export function usePortfolio() {
  const value = useContext(Context);
  if (!value) throw new Error("Portfolio provider is required.");
  return value;
}
export function Copy({ text }: { text: string }) {
  return usePortfolio().t(text);
}
