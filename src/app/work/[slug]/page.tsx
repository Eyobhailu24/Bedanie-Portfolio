import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { projects, profile } from "@/lib/content";
import { Reveal } from "@/components/motion";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return {
    title: project?.title ?? "Project not found",
    description: project?.context,
    alternates: { canonical: "/work/" + slug },
  };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <main id="main" className="project-page">
      <div className="container">
        <Link href="/#work" className="project-back text-link">
          <ArrowLeft size={16} />
          All selected work
        </Link>
        <div className="project-page-heading">
          <span className="section-label">
            <span>PROJECT {project.number} /</span>
            {project.category.toUpperCase()}
          </span>
          <h1>
            {project.title}
            <span>.</span>
          </h1>
          <div className="project-page-meta">
            <p>{project.subtitle}</p>
            <span>{project.organization}</span>
          </div>
        </div>
        <div className="project-cover">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority
            sizes="(max-width: 1250px) 100vw, 1200px"
          />
          <span className="cover-caption">
            {project.image.endsWith(".svg")
              ? "CONCEPTUAL VISUALIZATION · NOT RESEARCH DATA"
              : "ILLUSTRATIVE LANDSCAPE PHOTOGRAPHY"}
          </span>
        </div>
        <div className="project-body">
          <aside>
            <span className="eyebrow">METHODS & TOOLS</span>
            <div className="detail-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <a
              href={
                "mailto:" +
                profile.email +
                "?subject=" +
                encodeURIComponent("Let’s discuss: " + project.title)
              }
              className="text-link"
            >
              Discuss this work <ArrowUpRight size={16} />
            </a>
          </aside>
          <div className="project-narrative">
            <Reveal>
              <span className="eyebrow">01 / CONTEXT</span>
              <h2>
                The question
                <br />
                <em>behind the work.</em>
              </h2>
              <p>{project.context}</p>
            </Reveal>
            <Reveal>
              <span className="eyebrow">02 / APPROACH</span>
              <h2>
                From complexity
                <br />
                <em>to understanding.</em>
              </h2>
              <ol>
                {project.approach.map((step, i) => (
                  <li key={step}>
                    <span>0{i + 1}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal>
              <span className="eyebrow">03 / CONTRIBUTION</span>
              <h2>
                Bringing it
                <br />
                <em>all together.</em>
              </h2>
              <p>{project.contribution}</p>
              <p className="project-source">
                Based on the professional résumé. This overview describes
                contributions and methods; it does not present a published
                dataset or quantified evaluation.
              </p>
            </Reveal>
          </div>
        </div>
        <Link href={"/work/" + next.slug} className="next-project">
          <div>
            <span className="eyebrow">CONTINUE EXPLORING / NEXT PROJECT</span>
            <h2>{next.title}</h2>
          </div>
          <ArrowDownRight size={48} strokeWidth={1} />
        </Link>
      </div>
    </main>
  );
}
