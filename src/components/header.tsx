"use client";
import { usePortfolio, Copy } from "@/components/portfolio-provider";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { ReadingProgress } from "@/components/motion";
import { ThemeToggle } from "@/components/theme";
export function Header() {
  const { content, t } = usePortfolio();
  const links = content.navigation;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();
  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <header className="site-header">
      <ReadingProgress />
      <div className="container nav-inner">
        <Link href="/" className="wordmark">
          <span className="brand-symbol" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path
                d="m7 22 9-13 9 13M7 22h18"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <circle cx="7" cy="22" r="3" fill="currentColor" />
              <circle cx="16" cy="9" r="3" fill="currentColor" />
              <circle cx="25" cy="22" r="3" fill="currentColor" />
            </svg>
          </span>
          <span className="wordmark-name">
            {content.profile.name.toUpperCase()}
            <span>
              <Copy text={"STATISTICS / DATA SCIENCE"} />
            </span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label={t("Main navigation")}>
          {links.map((link) => (
            <Link
              key={link.id}
              href={"/#" + link.id}
              className={active === link.id ? "active" : ""}
              aria-current={
                pathname === "/" && active === link.id ? "location" : undefined
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <Link href="/#contact" className="nav-contact">
            <Copy text={"Let's connect"} />
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="mobile-menu"
                aria-label={t("Open navigation")}
              >
                <Menu size={24} />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="mobile-sheet">
              <SheetTitle>
                <Copy text={"Explore the portfolio"} />
              </SheetTitle>
              <SheetDescription>
                <Copy text={"Research, experience, and ideas."} />
              </SheetDescription>
              <nav aria-label={t("Mobile navigation")}>
                {[...links, ...content.mobileNavigation].map((link, i) => (
                  <Link
                    key={link.id}
                    href={"/#" + link.id}
                    onClick={() => setOpen(false)}
                  >
                    <span>
                      <Copy text={"0"} />
                      {i + 1}
                    </span>
                    {link.label}
                  </Link>
                ))}
              </nav>
              <p className="mobile-menu-note">
                <Copy text={"A little curiosity changes everything."} />
              </p>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
