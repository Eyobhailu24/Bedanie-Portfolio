"use client";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { usePortfolio, Copy } from "@/components/portfolio-provider";
export function Footer() {
  const { content } = usePortfolio();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link href="/" className="footer-name">
          {content.profile.name}
          <span>
            <Copy text={"Curiosity. Rigor. Real-world impact."} />
          </span>
        </Link>
        <p>
          <Copy text={"© "} />
          {new Date().getFullYear()} {content.profile.name}
        </p>
        <a href="#top" className="back-top">
          <Copy text={"Back to top "} />
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
