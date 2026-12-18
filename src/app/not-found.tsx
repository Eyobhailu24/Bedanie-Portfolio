import { Copy } from "@/components/portfolio-provider";
import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="not-found container">
      <span className="section-label">
        <Copy text={"404 / A SMALL DETOUR"} />
      </span>
      <h1>
        <Copy text={"Some questions"} />
        <br />
        <em>
          <Copy text={"lead elsewhere."} />
        </em>
      </h1>
      <p>
        <Copy
          text={"This page couldn’t be found. There’s still plenty to explore."}
        />
      </p>
      <Link href="/" className="primary-button">
        <Copy text={"Return home"} />
      </Link>
    </main>
  );
}
