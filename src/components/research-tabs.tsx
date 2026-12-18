"use client";
import { ArrowUpRight, BookOpen, GraduationCap, Award } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { credentials, research, profile } from "@/lib/content";
export function ResearchTabs() {
  return (
    <Tabs defaultValue="research" className="research-tabs">
      <TabsList className="research-tab-list">
        <TabsTrigger value="research">
          <BookOpen size={16} />
          Research & writing
        </TabsTrigger>
        <TabsTrigger value="teaching">
          <GraduationCap size={17} />
          Teaching
        </TabsTrigger>
        <TabsTrigger value="credentials">
          <Award size={16} />
          Credentials
        </TabsTrigger>
      </TabsList>
      <TabsContent value="research" className="research-tab-content">
        <div className="research-grid">
          {research.map((item, i) => (
            <article className="research-card" key={item.title}>
              <div className="research-card-top">
                <span className="eyebrow">{item.type}</span>
                <span className="research-index">0{i + 1}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <div className="research-footnote">
          <p>
            Spatial statistics, public health, energy, and socio-economic
            research.
          </p>
          <a href={profile.faculty} target="_blank" rel="noreferrer">
            Lincoln University faculty directory <ArrowUpRight size={16} />
          </a>
        </div>
      </TabsContent>
      <TabsContent value="teaching" className="research-tab-content">
        <div className="teaching-grid">
          <article>
            <span className="eyebrow">ACADEMIC LEADERSHIP</span>
            <h3>
              Building places
              <br />
              where ideas grow.
            </h3>
            <p>
              Six years of department leadership, launching an undergraduate
              Statistics program, establishing computing labs, recruiting
              faculty, and developing core teaching materials.
            </p>
            <div className="teaching-stat">
              <strong>12+</strong>
              <span>
                weekly credit hours taught,
                <br />
                as documented in the résumé
              </span>
            </div>
          </article>
          <div className="teaching-details">
            <div>
              <h4>Courses & mentorship</h4>
              <p>
                Biostatistics, econometrics, spatial statistics, regression,
                mathematics, computer science, and programming in R, SAS, Stata,
                and SPSS. Graduate mentorship in statistical software and
                analytical methods.
              </p>
            </div>
            <div>
              <h4>Practical learning</h4>
              <p>
                Graduate data science curricula, accessible lab guides, non-code
                manuals, and workshops for research staff and water-quality
                management teams.
              </p>
            </div>
            <div>
              <h4>International exchange</h4>
              <p>
                Visiting-scholar seminar presentations at KU Leuven, Belgium,
                and HTW Berlin, Germany, connecting analytical research with an
                international academic community.
              </p>
            </div>
            <div>
              <h4>Applied analysis & ongoing learning</h4>
              <p>
                Exploratory work with public-health, esophageal-cancer, Titanic,
                infectious-disease, economic, and industry datasets in R,
                Python, and SQL. Coursework includes Harvard?s dslabs,
                Davidson?s DVDrental and AdventureWorks datasets, and
                Excel-based marketing analytics.
              </p>
            </div>
          </div>
        </div>
      </TabsContent>
      <TabsContent value="credentials" className="research-tab-content">
        <div className="credential-list">
          {credentials.map((item) => (
            <article key={item.title}>
              <Award size={22} strokeWidth={1.3} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.issuer}</p>
              </div>
              <span>{item.date}</span>
            </article>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
}
