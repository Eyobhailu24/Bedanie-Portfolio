"use client";

import Image from "next/image";
import { usePortfolio } from "@/components/portfolio-provider";

export function HeroPortrait() {
  const { content } = usePortfolio();

  return (
    <div className="hero-portrait-scene">
      <div className="portrait-backdrop" aria-hidden="true" />
      <div className="portrait-image-wrap">
        <Image
          className="hero-portrait-image"
          src="/images/bedanie-portrait-extended.png"
          alt={content.profile.name}
          width={1448}
          height={1086}
          sizes="(max-width: 700px) 118vw, (max-width: 1100px) 60vw, 660px"
          preload
        />
      </div>
    </div>
  );
}
