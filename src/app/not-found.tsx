import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function NotFound() {
  return (
    <main id="main" className="not-found container">
      <span className="section-label">404 / A SMALL DETOUR</span>
      <h1>
        Some questions
        <br />
        <em>lead elsewhere.</em>
      </h1>
      <p>This page couldn’t be found. There’s still plenty to explore.</p>
      <Link href="/" className="primary-button">
        Return home <ArrowUpRight size={18} />
      </Link>
    </main>
  );
}
