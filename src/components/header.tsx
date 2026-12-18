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
    const sections = document.querySelectorAll("main section[id]");
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <header className="site-header">
      <ReadingProgress />
      <div className="container nav-inner">
        <Link href="/" className="wordmark">
          b<span className="wordmark-dot">.</span>
          <span className="wordmark-name">
            BEDANIE BULTY<span>RESEARCHER & DATA SCIENTIST</span>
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
        <Link href="/#contact" className="nav-contact">
          Let’s connect <ArrowUpRight size={15} />
        </Link>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button className="mobile-menu" aria-label="Open navigation">
              <Menu size={25} />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="mobile-sheet">
            <SheetTitle className="font-serif text-3xl">Explore</SheetTitle>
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
                  <ArrowUpRight size={22} />
                </Link>
              ))}
            </nav>
            <p className="mobile-menu-note">Making sense of a complex world.</p>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
