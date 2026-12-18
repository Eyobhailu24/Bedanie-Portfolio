"use client";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { MapPin, BriefcaseBusiness } from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
import { Reveal } from "@/components/motion";
export function Journey() {
  const { content, t } = usePortfolio();
  const [filter, setFilter] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 70%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 70, damping: 25 });
  const categories = [
    ...new Set(content.experience.map((item) => item.category)),
  ];
  const visible = content.experience.filter(
    (item) => !filter || item.category === filter,
  );
  return (
    <div className="journey">
      <div className="journey-filters" aria-label={t(t("Filter experience"))}>
        <button
          onClick={() => setFilter("")}
          aria-pressed={!filter}
          className={!filter ? "selected" : ""}
        >
          {t("All experience")}
        </button>
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={filter === item ? "selected" : ""}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="career-timeline" ref={ref}>
        <div className="career-track" aria-hidden="true">
          <motion.div style={{ scaleY: reduced ? 1 : scaleY }} />
        </div>
        {visible.map((item) => (
          <Reveal key={item.id} className="career-entry">
            <span className="career-dot" aria-hidden="true" />
            <div className="career-date">
              <BriefcaseBusiness size={15} />
              <span>{item.period}</span>
              {item.current && (
                <span className="current-tag">{t("CURRENT")}</span>
              )}
            </div>
            <article className="career-card">
              <div className="career-card-header">
                <div>
                  <h3>{item.organization}</h3>
                  <p className="career-role">{item.role}</p>
                </div>
                <span className="career-category">{item.category}</span>
              </div>
              <p className="career-location">
                <MapPin size={14} />
                {item.location}
              </p>
              <p className="career-description">{item.description}</p>
              <ul>
                {item.details.map((detail, i) => (
                  <li key={i}>{detail}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
