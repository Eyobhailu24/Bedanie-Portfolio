"use client";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useReducedMotion } from "motion/react";
import { Pause, Play, MoveUpRight, ScanLine } from "lucide-react";

const models = [
  {
    name: "Spatial models",
    label: "Mapping relationships across space.",
    code: "SPATIAL FIELD",
    formula: "f(x, y) → insight",
  },
  {
    name: "Machine learning",
    label: "Finding structure in complex data.",
    code: "PREDICTIVE SURFACE",
    formula: "X → model → Y",
  },
  {
    name: "Statistical inference",
    label: "Connecting observations to understanding.",
    code: "PROBABILITY FIELD",
    formula: "data → evidence",
  },
];
function surface(x: number, z: number, t: number, mode: number) {
  if (mode === 0)
    return (
      0.64 * Math.exp(-2.6 * ((x + 0.12) ** 2 + (z - 0.12) ** 2)) +
      0.12 * Math.sin(x * 4 + z * 2 + t) * Math.exp(-0.6 * (x * x + z * z))
    );
  if (mode === 1)
    return (
      0.22 * Math.sin(x * 3 + t * 0.5) * Math.cos(z * 2.5) +
      0.38 * Math.exp(-4 * ((x - 0.4) ** 2 + (z + 0.3) ** 2))
    );
  return 0.72 * Math.exp(-3.8 * (x * x + z * z)) + 0.05 * Math.cos(z * 5 + t);
}

export function ResearchScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const previousMode = useRef(0);
  const [mode, setMode] = useState(0);
  const [running, setRunning] = useState(true);
  const { resolvedTheme } = useTheme();
  const reduced = useReducedMotion();
  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const context = element.getContext("2d");
    if (!context) return;
    const fromMode = previousMode.current;
    previousMode.current = mode;
    let frame = 0;
    let visible = true;
    let start = 0;
    let last = 0;
    let width = 600,
      height = 440;
    const rgb = resolvedTheme === "dark" ? "91,198,255" : "4,122,195";
    const size = () => {
      const box = element.getBoundingClientRect();
      width = box.width;
      height = box.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (
        element.width !== Math.round(width * ratio) ||
        element.height !== Math.round(height * ratio)
      ) {
        element.width = Math.round(width * ratio);
        element.height = Math.round(height * ratio);
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const draw = (now: number) => {
      if (!start) start = now;
      if (now - last < 32 && frame) {
        frame = requestAnimationFrame(draw);
        return;
      }
      last = now;
      const quiet = reduced || !running;
      const time = quiet ? 0 : (now - start) / 4500;
      const blend = quiet ? 1 : Math.min((now - start) / 800, 1);
      context.clearRect(0, 0, width, height);
      const angle =
        -0.48 + Math.sin(time * 0.22) * 0.09 + pointer.current.x * 0.08;
      const project = (x: number, z: number) => {
        const value =
          surface(x, z, time, fromMode) * (1 - blend) +
          surface(x, z, time, mode) * blend;
        const rx = x * Math.cos(angle) - z * Math.sin(angle);
        const rz = x * Math.sin(angle) + z * Math.cos(angle);
        return {
          x: width * 0.51 + rx * width * 0.32,
          y:
            height * 0.66 +
            rz * height * 0.18 -
            value * height * 0.6 +
            pointer.current.y * rz * 6,
          value,
        };
      };
      const n = 37;
      for (let row = 0; row < n; row++) {
        context.beginPath();
        for (let col = 0; col < n; col++) {
          const p = project(-1 + (2 * col) / (n - 1), -1 + (2 * row) / (n - 1));
          if (!col) context.moveTo(p.x, p.y);
          else context.lineTo(p.x, p.y);
        }
        context.strokeStyle =
          "rgba(" + rgb + "," + (0.21 + (0.3 * row) / n) + ")";
        context.lineWidth = 0.8;
        context.stroke();
      }
      for (let col = 0; col < n; col++) {
        context.beginPath();
        for (let row = 0; row < n; row++) {
          const p = project(-1 + (2 * col) / (n - 1), -1 + (2 * row) / (n - 1));
          if (!row) context.moveTo(p.x, p.y);
          else context.lineTo(p.x, p.y);
        }
        context.strokeStyle = "rgba(" + rgb + ",.19)";
        context.lineWidth = 0.7;
        context.stroke();
      }
      for (let i = 0; i < 12; i++) {
        const x = Math.sin(i * 7.4) * 0.8,
          z = Math.cos(i * 4.1) * 0.8;
        const p = project(x, z);
        const pulse = quiet ? 0.7 : 0.55 + 0.45 * Math.sin(time * 2 + i);
        context.beginPath();
        context.arc(p.x, p.y, 3 + pulse * 2, 0, Math.PI * 2);
        context.fillStyle = "rgba(" + rgb + ",.10)";
        context.fill();
        context.beginPath();
        context.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        context.fillStyle = "rgba(" + rgb + ",.95)";
        context.fill();
      }
      element.parentElement?.setAttribute("data-ready", "true");
      if (!quiet && visible && !document.hidden)
        frame = requestAnimationFrame(draw);
    };
    const render = () => {
      cancelAnimationFrame(frame);
      last = 0;
      draw(performance.now());
    };
    const resize = new ResizeObserver(() => {
      size();
      render();
    });
    resize.observe(element);
    size();
    render();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) render();
      else cancelAnimationFrame(frame);
    });
    observer.observe(element);
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(frame);
      else if (visible) render();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [mode, running, resolvedTheme, reduced]);
  return (
    <div
      className="research-scene"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: (event.clientX - box.left) / box.width - 0.5,
          y: (event.clientY - box.top) / box.height - 0.5,
        };
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
    >
      <div className="scene-topline">
        <span>
          <ScanLine size={13} />
          RESEARCH EXPLORER
        </span>
        <span>FIG. 01 / {models[mode].code}</span>
      </div>
      <div
        className="surface-display"
        role="img"
        aria-label="An illustrative three-dimensional statistical surface made of sky-blue grid lines and data points"
      >
        <svg
          className="surface-fallback"
          viewBox="0 0 600 420"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="fallback-grid"
              width="25"
              height="25"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M25 0H0V25"
                fill="none"
                stroke="currentColor"
                strokeWidth=".5"
              />
            </pattern>
          </defs>
          <ellipse
            cx="300"
            cy="270"
            rx="220"
            ry="100"
            fill="url(#fallback-grid)"
            opacity=".5"
          />
          {Array.from({ length: 19 }, (_, i) => (
            <path
              key={i}
              d={
                "M80 " +
                (220 + i * 5) +
                " Q300 " +
                (20 + i * 12) +
                " 520 " +
                (220 + i * 5)
              }
              stroke="currentColor"
              opacity=".4"
              fill="none"
            />
          ))}
        </svg>
        <canvas ref={canvas} aria-hidden="true" />
        <span className="axis axis-x">x / observations</span>
        <span className="axis axis-y">y / relationships</span>
        <span className="surface-formula">{models[mode].formula}</span>
        <div className="surface-annotation">
          <span className="signal-dot" />
          <span>
            Patterns emerge.
            <br />
            <strong>Understanding follows.</strong>
          </span>
          <MoveUpRight size={17} />
        </div>
      </div>
      <div className="scene-controls">
        <div className="model-options" aria-label="Explore research models">
          {models.map((model, i) => (
            <button
              type="button"
              key={model.name}
              aria-pressed={mode === i}
              onClick={() => setMode(i)}
            >
              {model.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="scene-pause"
          aria-label={
            running ? "Pause research animation" : "Play research animation"
          }
          aria-pressed={!running}
          onClick={() => setRunning(!running)}
        >
          {running ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </div>
      <div className="scene-caption">
        <span aria-live="polite">{models[mode].label}</span>
        <span>CONCEPTUAL VISUALIZATION</span>
      </div>
    </div>
  );
}
