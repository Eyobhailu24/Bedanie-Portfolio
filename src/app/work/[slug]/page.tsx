import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Layers } from "lucide-react";
import { getSnapshot } from "@/lib/portfolio-store";
import { Reveal } from "@/components/motion";
import { Copy } from "@/components/portfolio-provider";
import { translate } from "@/lib/portfolio-schema";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await getSnapshot();
  const project = data.projects.find((item) => item.slug === slug);
  return {
    title: project?.title || translate(data, "Project not found"),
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
  const { data } = await getSnapshot();
  const projects = data.projects;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <main id="main" className="project-page">
      <div className="container">
        <Link href="/#work" className="project-back text-link">
          <ArrowLeft size={16} />
          <Copy text={"All selected work"} />
        </Link>
        <div className="project-page-heading">
          <span className="section-label">
            <span>
              <Copy text={"PROJECT "} />
              {project.number} <Copy text={"/"} />
            </span>
            {project.category}
          </span>
          <h1>
            {project.title}
            <span>
              <Copy text={"."} />
            </span>
          </h1>
          <div className="project-page-meta">
            <p>{project.subtitle}</p>
            <span>{project.organization}</span>
          </div>
        </div>
        <div className="project-detail-banner">
          <span className="project-detail-symbol">
            <Layers size={38} strokeWidth={1} />
          </span>
          <p>{project.summary}</p>
        </div>
        <div className="project-body">
          <aside>
            <span className="eyebrow">
              <Copy text={"METHODS & TOOLS"} />
            </span>
            <div className="detail-tags">
              {project.tags.map((tag, i) => (
                <span key={i}>{tag}</span>
              ))}
            </div>
            <a
              href={
                "mailto:" +
                data.profile.email +
                "?subject=" +
                encodeURIComponent(project.title)
              }
              className="text-link"
            >
              <Copy text={"Discuss this work"} />
            </a>
          </aside>
          <div className="project-narrative">
            <Reveal>
              <span className="eyebrow">
                <Copy text={"01 / CONTEXT"} />
              </span>
              <h2>
                <Copy text={"The question"} />
                <br />
                <em>
                  <Copy text={"behind the work."} />
                </em>
              </h2>
              <p>{project.context}</p>
            </Reveal>
            <Reveal>
              <span className="eyebrow">
                <Copy text={"02 / APPROACH"} />
              </span>
              <h2>
                <Copy text={"From complexity"} />
                <br />
                <em>
                  <Copy text={"to understanding."} />
                </em>
              </h2>
              <ol>
                {project.approach.map((step, i) => (
                  <li key={i}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal>
              <span className="eyebrow">
                <Copy text={"03 / CONTRIBUTION"} />
              </span>
              <h2>
                <Copy text={"Bringing it"} />
                <br />
                <em>
                  <Copy text={"all together."} />
                </em>
              </h2>
              <p>{project.contribution}</p>
            </Reveal>
          </div>
        </div>
        {projects.length > 1 && (
          <Link href={"/work/" + next.slug} className="next-project">
            <div>
              <span className="eyebrow">
                <Copy text={"CONTINUE EXPLORING / NEXT PROJECT"} />
              </span>
              <h2>{next.title}</h2>
            </div>
          </Link>
        )}
      </div>
    </main>
  );
}
