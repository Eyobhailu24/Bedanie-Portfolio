"use client";

import { Fragment } from "react";
import { usePortfolio, Copy } from "@/components/portfolio-provider";
import Link from "next/link";
import {
  ArrowDown,
  Download,
  MapPin,
  Sparkles,
  ChartNoAxesCombined,
  Network,
  Map,
  Code2,
  Presentation,
  GraduationCap,
} from "lucide-react";
import { ResearchScene } from "@/components/research-scene";
import { ResearchProcess } from "@/components/research-process";
import { Reveal } from "@/components/motion";
import { ProjectGrid } from "@/components/project-grid";
import { Journey } from "@/components/journey";
import { ResearchTabs } from "@/components/research-tabs";
import { Contact } from "@/components/contact";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
const expertiseIcons = [
  ChartNoAxesCombined,
  Network,
  Map,
  Code2,
  Presentation,
  GraduationCap,
];

function SectionLabel({
  number,
  children,
  light = false,
}: {
  number: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className={"section-label" + (light ? " light" : "")}>
      <span>
        {number} <Copy text={"/"} />
      </span>
      {children}
    </div>
  );
}
export default function PortfolioHome() {
  const { content } = usePortfolio();
  const { education, expertise, profile } = content;
  const sections: Record<string, React.ReactNode> = {
    hero: (
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-ambient" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-status">
              <span className="signal-dot" />
              <Copy text={"RESEARCH WITH PURPOSE"} />
            </div>
            <p className="hero-name">
              {profile.name},
              <span>
                <Copy text={"PhD"} />
              </span>
            </p>
            <h1 id="hero-heading">
              <Copy text={"Turning data"} />
              <br />
              <Copy text={"into "} />
              <span>
                <Copy text={"discovery."} />
              </span>
            </h1>
            <div className="hero-disciplines">
              {profile.title.split("\u00b7").map((title, i) => (
                <span key={i}>{title.trim()}</span>
              ))}
            </div>
            <p className="hero-description">
              <Copy
                text={
                  "I explore the patterns that connect our world. Bringing statistical rigor and machine learning to questions that matter in science, the environment, and people's lives."
                }
              />
            </p>
            <div className="hero-actions">
              <Button asChild className="primary-button">
                <a href="#work">
                  <Copy text={"Explore my research"} />
                </a>
              </Button>
              <a href={profile.cvUrl} download className="secondary-button">
                <Download size={16} />
                <Copy text={"Download CV"} />
              </a>
            </div>
            <a
              href={profile.faculty}
              target="_blank"
              rel="noreferrer"
              className="hero-affiliation"
            >
              <span className="affiliation-icon">
                <GraduationCap size={19} />
              </span>
              <span>
                <strong>
                  <Copy text={"Lincoln University"} />
                </strong>
                <span>
                  <Copy
                    text={"Postdoctoral Research Associate / Missouri, USA"}
                  />
                </span>
              </span>
            </a>
          </div>
          <div className="hero-art">
            <ResearchScene />
          </div>
        </div>
        <div className="container hero-bottom">
          <div className="hero-bottom-note">
            <span className="hero-experience">
              <Copy text={"18"} />
              <span>
                <Copy text={"+"} />
              </span>
            </span>
            <p>
              <Copy text={"Years connecting"} />
              <br />
              <strong>
                <Copy text={"data to understanding."} />
              </strong>
            </p>
          </div>
          <div className="hero-focus">
            <span>
              <Copy text={"RESEARCH FOCUS"} />
            </span>
            <p>
              <Copy text={"Statistical inference "} />
              <i>
                <Copy text={"/"} />
              </i>{" "}
              <Copy text={"Spatial analytics "} />
              <i>
                <Copy text={"/"} />
              </i>{" "}
              <Copy text={"AI & ML"} />
            </p>
          </div>
          <a href="#about" className="scroll-cue">
            <span>
              <Copy text={"SCROLL TO EXPLORE"} />
            </span>
            <span className="scroll-cue-icon">
              <ArrowDown size={16} />
            </span>
          </a>
        </div>
      </section>
    ),
    about: (
      <section id="about" className="section about-section">
        <div className="container">
          <Reveal>
            <SectionLabel number="01">
              <Copy text={"THE PERSON BEHIND THE DATA"} />
            </SectionLabel>
          </Reveal>
          <div className="about-grid">
            <Reveal>
              <h2>
                <Copy text={"Curiosity at heart."} />
                <br />
                <em>
                  <Copy text={"Evidence at work."} />
                </em>
              </h2>
              <div className="about-location">
                <MapPin size={15} />
                <Copy text={"Rooted in Ethiopia. Based in Missouri."} />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="about-copy">
              <p className="lead">
                <Copy
                  text={
                    "Good analysis starts with the right questions—and a deep understanding of the people behind the numbers."
                  }
                />
              </p>
              <p>
                <Copy
                  text={
                    "I’m Bedanie, a statistician, biostatistician, data scientist, and educator with over 18 years of experience across academia, government, and consulting. My work brings statistical rigor to complex challenges in public health, the environment, and business."
                  }
                />
              </p>
              <p>
                <Copy
                  text={
                    "Today, I’m a Postdoctoral Research Associate at Lincoln University in Missouri, applying AI and machine learning to research while helping graduate students develop their own analytical thinking."
                  }
                />
              </p>
              <Link href="#experience" className="text-link">
                <Copy text={"Follow my journey"} />
              </Link>
            </Reveal>
          </div>
          <Reveal>
            <div className="stats-row">
              <div>
                <span className="stat-value">
                  <Copy text={"18"} />
                  <span>
                    <Copy text={"+"} />
                  </span>
                </span>
                <p>
                  <Copy text={"Years of experience"} />
                </p>
              </div>
              <div>
                <span className="stat-value">
                  <Copy text={"6"} />
                </span>
                <p>
                  <Copy text={"Years of department leadership"} />
                </p>
              </div>
              <div>
                <span className="stat-value">
                  <Copy text={"3"} />
                </span>
                <p>
                  <Copy text={"Degrees. A lifelong curiosity."} />
                </p>
              </div>
              <div className="stats-note">
                <Sparkles size={22} strokeWidth={1.2} />
                <p>
                  <Copy text={"Research that connects"} />
                  <br />
                  <Copy text={"theory to the world."} />
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    ),
    method: <ResearchProcess />,
    work: (
      <section id="work" className="section work-section">
        <div className="container">
          <Reveal>
            <SectionLabel number="02">
              <Copy text={"SELECTED WORK"} />
            </SectionLabel>
            <div className="section-heading-row">
              <h2>
                <Copy text={"Complex questions."} />
                <br />
                <em>
                  <Copy text={"Considered answers."} />
                </em>
              </h2>
              <p>
                <Copy
                  text={
                    "From environmental intelligence to public-interest research, a selection of the problems I’ve helped explore."
                  }
                />
              </p>
            </div>
          </Reveal>
          <ProjectGrid />
        </div>
      </section>
    ),
    expertise: (
      <section id="expertise" className="section expertise-section">
        <div className="container">
          <Reveal>
            <SectionLabel number="03" light>
              <Copy text={"THE TOOLKIT"} />
            </SectionLabel>
            <div className="section-heading-row">
              <h2>
                <Copy text={"Many disciplines."} />
                <br />
                <em>
                  <Copy text={"One analytical mindset."} />
                </em>
              </h2>
              <p>
                <Copy
                  text={
                    "Deep statistical foundations. Practical tools. The ability to bring them together for the question at hand."
                  }
                />
              </p>
            </div>
          </Reveal>
          <div className="expertise-grid">
            {expertise.map((item, i) => {
              const Icon = expertiseIcons[i % expertiseIcons.length];
              return (
                <Reveal
                  key={item.number}
                  delay={(i % 3) * 0.06}
                  className="expertise-card"
                >
                  <div className="expertise-card-top">
                    <Icon size={28} strokeWidth={1.15} />
                    <span>{item.number}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="skill-tags">
                    {item.skills.map((skill) => (
                      <Badge key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  {"additional" in item && (
                    <p className="additional-skills">{item.additional}</p>
                  )}
                </Reveal>
              );
            })}
          </div>
          <div className="tools-strip">
            <span>
              <Copy text={"TOOLS I THINK WITH"} />
            </span>
            <div>
              <Copy text={"R "} />
              <i>
                <Copy text={"/"} />
              </i>{" "}
              <Copy text={"Python "} />
              <i>
                <Copy text={"/"} />
              </i>{" "}
              <Copy text={"SAS "} />
              <i>
                <Copy text={"/"} />
              </i>{" "}
              <Copy text={"Stata "} />
              <i>
                <Copy text={"/"} />
              </i>{" "}
              <Copy text={"SQL"} />{" "}
              <i>
                <Copy text={"/"} />
              </i>{" "}
              <Copy text={"Power BI"} />
            </div>
          </div>
        </div>
      </section>
    ),
    experience: (
      <section id="experience" className="section experience-section">
        <div className="container">
          <Reveal>
            <SectionLabel number="04">
              <Copy text={"THE JOURNEY"} />
            </SectionLabel>
            <div className="section-heading-row">
              <h2>
                <Copy text={"A career in"} />
                <br />
                <em>
                  <Copy text={"asking what’s next."} />
                </em>
              </h2>
              <p>
                <Copy
                  text={
                    "Across classrooms, institutions, and research teams—building knowledge and putting it to work."
                  }
                />
              </p>
            </div>
          </Reveal>
          <Journey />
        </div>
      </section>
    ),
    research: (
      <section id="research" className="section research-section">
        <div className="container">
          <Reveal>
            <SectionLabel number="05">
              <Copy text={"IDEAS IN PRACTICE"} />
            </SectionLabel>
            <div className="section-heading-row">
              <h2>
                <Copy text={"Knowledge grows"} />
                <br />
                <em>
                  <Copy text={"when it’s shared."} />
                </em>
              </h2>
              <p>
                <Copy
                  text={
                    "Research, teaching, and continuous learning are connected parts of the same practice."
                  }
                />
              </p>
            </div>
          </Reveal>
          <ResearchTabs />
        </div>
      </section>
    ),
    education: (
      <section id="education" className="section education-section">
        <div className="container">
          <div className="education-grid">
            <Reveal>
              <SectionLabel number="06">
                <Copy text={"A FOUNDATION FOR EXPLORATION"} />
              </SectionLabel>
              <h2>
                <Copy text={"Always"} />
                <br />
                <em>
                  <Copy text={"a student."} />
                </em>
              </h2>
              <p className="education-intro">
                <Copy
                  text={
                    "From mathematics to biostatistics, a foundation shaped by Addis Ababa University—and strengthened by a lifetime of learning."
                  }
                />
              </p>
              <div className="language-block">
                <span className="eyebrow">
                  <Copy text={"LANGUAGES"} />
                </span>
                <p>
                  <Copy text={"English "} />
                  <span>
                    <Copy text={"·"} />
                  </span>{" "}
                  <Copy text={"Afan Oromo "} />
                  <span>
                    <Copy text={"·"} />
                  </span>{" "}
                  <Copy text={"Amharic"} />
                </p>
                <span className="language-note">
                  <Copy
                    text={"High proficiency in speaking, reading & writing"}
                  />
                </span>
              </div>
            </Reveal>
            <div className="education-list">
              {education.map((item, i) => (
                <Reveal key={item.degree} delay={i * 0.08}>
                  <article className="education-item">
                    <span className="education-dates">{item.dates}</span>
                    <h3>{item.degree}</h3>
                    <p className="education-subject">{item.subject}</p>
                    <p className="education-institution">
                      <GraduationCap size={16} />
                      {item.institution}
                      <Copy text={", Ethiopia"} />
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    ),
    contact: <Contact />,
  };
  return (
    <main id="main">
      {content.sections
        .filter((section) => section.enabled)
        .map((section) => {
          const extra = content.extraSections.find(
            (item) => item.id === section.id,
          );
          return (
            <Fragment key={section.id}>
              {sections[section.id] ||
                (extra && (
                  <section className="section extra-section" id={extra.id}>
                    <div className="container">
                      <Reveal>
                        <p className="section-label">{extra.label}</p>
                        <h2>{extra.title}</h2>
                        <p className="extra-section-text">{extra.text}</p>
                        <ul>
                          {extra.items.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </Reveal>
                    </div>
                  </section>
                ))}
            </Fragment>
          );
        })}
    </main>
  );
}
