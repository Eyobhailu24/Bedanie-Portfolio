"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { ReadingProgress } from "@/components/motion";
import { ThemeToggle } from "@/components/theme";
const links = [
  { label: "About", id: "about" },
  { label: "Work", id: "work" },
  { label: "Expertise", id: "expertise" },
  { label: "Experience", id: "experience" },
  { label: "Research", id: "research" },
];
export function Header() {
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
            BEDANIE BULTY<span>STATISTICS / DATA SCIENCE</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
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
            Let&apos;s connect <ArrowUpRight size={15} />
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="mobile-menu"
                aria-label="Open navigation"
              >
                <Menu size={24} />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="mobile-sheet">
              <SheetTitle>Explore the portfolio</SheetTitle>
              <SheetDescription>
                Research, experience, and ideas.
              </SheetDescription>
              <nav aria-label="Mobile navigation">
                {[
                  ...links,
                  { label: "Education", id: "education" },
                  { label: "Contact", id: "contact" },
                ].map((link, i) => (
                  <Link
                    key={link.id}
                    href={"/#" + link.id}
                    onClick={() => setOpen(false)}
                  >
                    <span>0{i + 1}</span>
                    {link.label}
                    <ArrowUpRight size={20} />
                  </Link>
                ))}
              </nav>
              <p className="mobile-menu-note">
                A little curiosity changes everything.
              </p>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
