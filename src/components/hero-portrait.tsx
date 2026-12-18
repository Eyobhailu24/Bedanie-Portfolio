"use client";

import Image from "next/image";
import { Copy, usePortfolio } from "@/components/portfolio-provider";

export function HeroPortrait() {
  const { content } = usePortfolio();

  return (
    <figure className="hero-portrait-scene">
      <div className="portrait-landscape" aria-hidden="true">
        <div className="portrait-halo" />
      </div>
      <div className="portrait-kicker">
        <span className="signal-dot" />
        <Copy text="CURIOSITY, MADE HUMAN." />
      </div>
      <div className="portrait-image-wrap">
        <Image
          className="hero-portrait-image"
          src="/images/bedanie-portrait-slate.png"
          alt={content.profile.name}
          width={1254}
          height={1254}
          sizes="(max-width: 700px) 85vw, (max-width: 1100px) 44vw, 490px"
          preload
        />
      </div>
      <figcaption className="portrait-caption">
        <span className="portrait-caption-line" aria-hidden="true" />
        <div>
          <span>
            <Copy text="A LIFE IN RESEARCH" />
          </span>
          <p>
            <Copy text="Grounded in curiosity." />
            <br />
            <em><Copy text="Guided by evidence." /></em>
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
