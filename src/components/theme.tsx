"use client";
import { ThemeProvider, useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import type { ReactNode } from "react";

export function ColorThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey="bedanie-theme"
    >
      {children}
    </ThemeProvider>
  );
}
export function ThemeToggle() {
  const { setTheme } = useTheme();
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label="Toggle color theme"
      title="Switch between light and dark mode"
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
      <span className="sr-only">Light and dark appearance</span>
    </button>
  );
}
