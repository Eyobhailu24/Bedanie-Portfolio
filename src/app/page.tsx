import Link from "next/link";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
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
import { education, expertise, profile } from "@/lib/content";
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
      <span>{number} /</span>
      {children}
    </div>
  );
}
export default function Home() {
  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-ambient" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-status">
              <span className="signal-dot" />
              RESEARCH WITH PURPOSE
            </div>
            <p className="hero-name">
              Bedanie G. Bulty, <span>PhD</span>
            </p>
            <h1 id="hero-heading">
              Turning data
              <br />
              into <span>discovery.</span>
            </h1>
            <div className="hero-disciplines">
              <span>Statistician</span>
              <span>Data scientist</span>
              <span>Educator</span>
            </div>
            <p className="hero-description">
              I explore the patterns that connect our world. Bringing
              statistical rigor and machine learning to questions that
              matter&mdash;in science, the environment, and people&apos;s lives.
            </p>
            <div className="hero-actions">
              <Button asChild className="primary-button">
                <a href="#work">
                  Explore my research <ArrowUpRight size={17} />
                </a>
              </Button>
              <a
                href="/bedanie-bulty-cv.docx"
                download
                className="secondary-button"
              >
                <Download size={16} />
                Download CV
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
                <strong>Lincoln University</strong>
                <span>Postdoctoral Research Associate / Missouri, USA</span>
              </span>
              <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="hero-art">
            <ResearchScene />
          </div>
        </div>
        <div className="container hero-bottom">
          <div className="hero-bottom-note">
            <span className="hero-experience">
              18<span>+</span>
            </span>
            <p>
              Years connecting
              <br />
              <strong>data to understanding.</strong>
            </p>
          </div>
          <div className="hero-focus">
            <span>RESEARCH FOCUS</span>
            <p>
              Statistical inference <i>/</i> Spatial analytics <i>/</i> AI &amp;
              ML
            </p>
          </div>
          <a href="#about" className="scroll-cue">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-cue-icon">
              <ArrowDown size={16} />
            </span>
          </a>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="container">
          <Reveal>
            <SectionLabel number="01">THE PERSON BEHIND THE DATA</SectionLabel>
          </Reveal>
          <div className="about-grid">
            <Reveal>
              <h2>
                Curiosity at heart.
                <br />
                <em>Evidence at work.</em>
              </h2>
              <div className="about-location">
                <MapPin size={15} />
                Rooted in Ethiopia. Based in Missouri.
              </div>
            </Reveal>
            <Reveal delay={0.1} className="about-copy">
              <p className="lead">
                Good analysis starts with the right questions—and a deep
                understanding of the people behind the numbers.
              </p>
              <p>
                I’m Bedanie, a statistician, biostatistician, data scientist,
                and educator with over 18 years of experience across academia,
                government, and consulting. My work brings statistical rigor to
                complex challenges in public health, the environment, and
                business.
              </p>
              <p>
                Today, I’m a Postdoctoral Research Associate at Lincoln
                University in Missouri, applying AI and machine learning to
                research while helping graduate students develop their own
                analytical thinking.
              </p>
              <Link href="#experience" className="text-link">
                Follow my journey <ArrowDownRight size={17} />
              </Link>
            </Reveal>
          </div>
          <Reveal>
            <div className="stats-row">
              <div>
                <span className="stat-value">
                  18<span>+</span>
                </span>
                <p>Years of experience</p>
              </div>
              <div>
                <span className="stat-value">6</span>
                <p>Years of department leadership</p>
              </div>
              <div>
                <span className="stat-value">3</span>
                <p>Degrees. A lifelong curiosity.</p>
              </div>
              <div className="stats-note">
                <Sparkles size={22} strokeWidth={1.2} />
                <p>
                  Research that connects
                  <br />
                  theory to the world.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ResearchProcess />

      <section id="work" className="section work-section">
        <div className="container">
          <Reveal>
            <SectionLabel number="02">SELECTED WORK</SectionLabel>
            <div className="section-heading-row">
              <h2>
                Complex questions.
                <br />
                <em>Considered answers.</em>
              </h2>
              <p>
                From environmental intelligence to public-interest research, a
                selection of the problems I’ve helped explore.
              </p>
            </div>
          </Reveal>
          <ProjectGrid />
        </div>
      </section>

      <section id="expertise" className="section expertise-section">
        <div className="container">
          <Reveal>
            <SectionLabel number="03" light>
              THE TOOLKIT
            </SectionLabel>
            <div className="section-heading-row">
              <h2>
                Many disciplines.
                <br />
                <em>One analytical mindset.</em>
              </h2>
              <p>
                Deep statistical foundations. Practical tools. The ability to
                bring them together for the question at hand.
              </p>
            </div>
          </Reveal>
          <div className="expertise-grid">
            {expertise.map((item, i) => {
              const Icon = expertiseIcons[i];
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
            <span>TOOLS I THINK WITH</span>
            <div>
              R <i>/</i> Python <i>/</i> SAS <i>/</i> Stata <i>/</i> SQL{" "}
              <i>/</i> Power BI
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section experience-section">
        <div className="container">
          <Reveal>
            <SectionLabel number="04">THE JOURNEY</SectionLabel>
            <div className="section-heading-row">
              <h2>
                A career in
                <br />
                <em>asking what’s next.</em>
              </h2>
              <p>
                Across classrooms, institutions, and research teams—building
                knowledge and putting it to work.
              </p>
            </div>
          </Reveal>
          <Journey />
        </div>
      </section>

      <section id="research" className="section research-section">
        <div className="container">
          <Reveal>
            <SectionLabel number="05">IDEAS IN PRACTICE</SectionLabel>
            <div className="section-heading-row">
              <h2>
                Knowledge grows
                <br />
                <em>when it’s shared.</em>
              </h2>
              <p>
                Research, teaching, and continuous learning are connected parts
                of the same practice.
              </p>
            </div>
          </Reveal>
          <ResearchTabs />
        </div>
      </section>

      <section id="education" className="section education-section">
        <div className="container">
          <div className="education-grid">
            <Reveal>
              <SectionLabel number="06">
                A FOUNDATION FOR EXPLORATION
              </SectionLabel>
              <h2>
                Always
                <br />
                <em>a student.</em>
              </h2>
              <p className="education-intro">
                From mathematics to biostatistics, a foundation shaped by Addis
                Ababa University—and strengthened by a lifetime of learning.
              </p>
              <div className="language-block">
                <span className="eyebrow">LANGUAGES</span>
                <p>
                  English <span>·</span> Afan Oromo <span>·</span> Amharic
                </p>
                <span className="language-note">
                  High proficiency in speaking, reading & writing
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
                      {item.institution}, Ethiopia
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Contact />
    </main>
  );
}
