"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Network,
  ChartNoAxesCombined,
  Layers,
  Database,
  FlaskConical,
  Leaf,
} from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
const icons = [
  Leaf,
  ChartNoAxesCombined,
  Network,
  Layers,
  Database,
  FlaskConical,
];
export function ProjectGrid() {
  const { content, t } = usePortfolio();
  const projects = content.projects;
  const [filter, setFilter] = useState("");
  const reduced = useReducedMotion();
  const categories = [...new Set(projects.map((p) => p.category))];
  const filtered = !filter
    ? projects
    : projects.filter((p) => p.category === filter);
  return (
    <div>
      <div className="project-toolbar">
        <div className="project-filters" aria-label={t(t("Filter projects"))}>
          <button
            onClick={() => setFilter("")}
            aria-pressed={!filter}
            className={!filter ? "selected" : ""}
          >
            {t("All work")}
            <span>{String(projects.length).padStart(2, "0")}</span>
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
        <span className="project-count" aria-live="polite">
          {String(filtered.length).padStart(2, "0")} {t("selected projects")}
        </span>
      </div>
      <motion.div layout={!reduced} className="project-grid">
        {
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project, i) => {
              const Icon = icons[i % icons.length];
              return (
                <motion.article
                  layout={!reduced}
                  key={project.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: reduced ? 0 : 0.35 }}
                  className="project-card project-card-text"
                >
                  <Link href={"/work/" + project.slug} className="project-link">
                    <div className="project-card-head">
                      <span className="project-icon">
                        <Icon size={26} strokeWidth={1.4} />
                      </span>
                      <span className="project-category-pill">
                        {project.category}
                      </span>
                      <span className="project-watermark" aria-hidden="true">
                        {project.number}
                      </span>
                    </div>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <h3>{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>
                    <div className="project-tags">
                      {project.tags.map((tag, j) => (
                        <span key={j}>{tag}</span>
                      ))}
                    </div>
                    <div className="project-card-bottom">
                      <span>{project.organization}</span>
                      <strong>{t("Read project")}</strong>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </AnimatePresence>
        }
      </motion.div>
    </div>
  );
}
