"use client";
import { usePortfolio, Copy } from "@/components/portfolio-provider";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { CircleDot } from "lucide-react";
const points = Array.from({ length: 30 }, (_, i) => ({
  x: 50 + ((((Math.sin(i * 127.1 + 311.7) * 43758.5453) % 1) + 1) % 1) * 410,
  y: 48 + ((((Math.sin(i * 269.5 + 183.3) * 43758.5453) % 1) + 1) % 1) * 290,
}));
function position(i: number, stage: number) {
  if (stage === 0) return points[i];
  if (stage === 1)
    return { x: 48 + i * 14, y: 290 - i * 6.4 + Math.sin(i * 3.2) * 28 };
  const group = i % 3,
    angle = i * 2.4;
  return {
    x: 112 + group * 138 + Math.cos(angle) * 42,
    y: 180 + Math.sin(angle) * 56 + (group === 1 ? -46 : 20),
  };
}
export function ResearchProcess() {
  const { content, t } = usePortfolio();
  const steps = content.steps;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const manualSelection = useRef(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.05, 1]);
  useMotionValueEvent(
    scrollYProgress,
    "change",
    (value) =>
      !manualSelection.current &&
      !reduced &&
      setActive(Math.min(2, Math.floor(value * 3))),
  );
  useEffect(() => {
    const resumeScroll = () => {
      manualSelection.current = false;
    };
    const onKey = (event: KeyboardEvent) => {
      if (
        [
          "ArrowDown",
          "ArrowUp",
          "PageDown",
          "PageUp",
          "Home",
          "End",
          " ",
        ].includes(event.key)
      )
        resumeScroll();
    };
    window.addEventListener("wheel", resumeScroll, { passive: true });
    window.addEventListener("touchmove", resumeScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", resumeScroll);
      window.removeEventListener("touchmove", resumeScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  return (
    <section
      ref={ref}
      className="process-section"
      aria-labelledby="process-title"
    >
      <div className="container process-sticky">
        <div className="process-copy">
          <div className="section-label">
            <span>
              <CircleDot size={13} />
            </span>
            <Copy text={"THE RESEARCH MINDSET"} />
          </div>
          <h2 id="process-title">
            <Copy text={"Every insight"} />
            <br />
            <Copy text={"starts with"} />
            <br />
            <em>
              <Copy text={"a question."} />
            </em>
          </h2>
          <p className="process-intro">
            <Copy text={"A thoughtful process."} />
            <br />
            <Copy text={"From the first observation to the bigger picture."} />
          </p>
          <div className="process-steps">
            {steps.map((step, i) => (
              <button
                className={"process-step" + (active === i ? " is-active" : "")}
                key={step.title}
                aria-pressed={active === i}
                onClick={() => {
                  manualSelection.current = true;
                  setActive(i);
                }}
              >
                <span>
                  <Copy text={"0"} />
                  {i + 1}
                </span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="process-visual">
          <div className="process-visual-header">
            <span>
              <Copy text={"THE SHAPE OF UNDERSTANDING"} />
            </span>
            <span>
              <Copy text={"0"} />
              {active + 1} <Copy text={"/ 03"} />
            </span>
          </div>
          <svg
            viewBox="0 0 520 390"
            role="img"
            aria-label={t("Conceptual visualization: ") + steps[active].title}
          >
            <defs>
              <pattern
                id="process-grid"
                width="26"
                height="26"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M26 0H0V26"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth=".45"
                  opacity=".15"
                />
              </pattern>
            </defs>
            <rect
              x="25"
              y="20"
              width="470"
              height="345"
              fill="url(#process-grid)"
            />
            <path d="M35 345H485M35 345V35" className="plot-axis" />
            <motion.path
              d="M48 298C130 310 160 196 245 190S350 121 460 96"
              className="process-fit"
              style={{ pathLength: reduced ? 1 : pathLength }}
            />
            {points.map((_, i) => {
              const p = position(i, active);
              return (
                <motion.circle
                  key={i}
                  initial={false}
                  animate={{ cx: p.x, cy: p.y, r: active === 2 ? 5 : 3.5 }}
                  transition={{
                    duration: reduced ? 0 : 0.8,
                    delay: reduced ? 0 : i * 0.009,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={"process-point point-" + (i % 3)}
                />
              );
            })}
          </svg>
          <div className="process-visual-bottom">
            <span className="signal-dot" />
            <p>{steps[active].label}</p>
            <span>
              <Copy text={"ILLUSTRATIVE"} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
