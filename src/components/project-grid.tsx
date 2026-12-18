"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/content";
const filters = ["All work", "Environment", "Research", "Consulting"] as const;
export function ProjectGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All work");
  const reduced = useReducedMotion();
  const filtered =
    filter === "All work"
      ? projects
      : projects.filter((p) => p.category === filter);
  return (
    <div>
      <div className="project-toolbar">
        <div className="project-filters" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={filter === item ? "selected" : ""}
            >
              {item}
              {item === "All work" && <span>06</span>}
            </button>
          ))}
        </div>
        <span className="project-count" aria-live="polite">
          {String(filtered.length).padStart(2, "0")} selected projects
        </span>
      </div>
      <motion.div layout={!reduced} className="project-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((project) => (
            <motion.article
              key={project.slug}
              layout={!reduced}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.3 }}
              className="project-card"
            >
              <Link href={"/work/" + project.slug} className="project-link">
                <div className="project-image">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 42vw"
                  />
                  <span className="project-category">{project.category}</span>
                  <span className="project-open">
                    <ArrowUpRight size={23} />
                  </span>
                  {project.image.endsWith(".svg") && (
                    <span className="illustration-label">
                      CONCEPTUAL VISUALIZATION
                    </span>
                  )}
                </div>
                <div className="project-info">
                  <div>
                    <p className="eyebrow">{project.subtitle}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="project-number">/{project.number}</span>
                </div>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="image-note">
        Landscape photography is illustrative; project descriptions reflect
        professional work.
      </p>
    </div>
  );
}
