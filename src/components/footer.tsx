import Link from "next/link";
import { ArrowUp } from "lucide-react";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link href="/" className="footer-name">
          Bedanie G. Bulty, PhD<span>Curiosity. Rigor. Real-world impact.</span>
        </Link>
        <p>© {new Date().getFullYear()} Bedanie G. Bulty</p>
        <a href="#top" className="back-top">
          Back to top <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
