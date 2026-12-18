"use client";
import { Copy, usePortfolio } from "@/components/portfolio-provider";
import { ThemeProvider, useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import type { ReactNode } from "react";

export function ColorThemeProvider({
  children,
  defaultTheme = "system",
}: {
  children: ReactNode;
  defaultTheme?: string;
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme={defaultTheme}
      enableSystem
      disableTransitionOnChange
      storageKey="bedanie-theme"
    >
      {children}
    </ThemeProvider>
  );
}
export function ThemeToggle() {
  const { t } = usePortfolio();
  const { setTheme } = useTheme();
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={t("Toggle color theme")}
      title={t("Switch between light and dark mode")}
      onClick={() =>
        setTheme(
          document.documentElement.classList.contains("dark")
            ? "light"
            : "dark",
        )
      }
    >
      <Sun className="theme-sun" size={18} />
      <Moon className="theme-moon" size={18} />
      <span className="sr-only">
        <Copy text={"Light and dark appearance"} />
      </span>
    </button>
  );
}
