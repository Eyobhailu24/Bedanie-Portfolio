"use client";

import { usePortfolio, Copy } from "@/components/portfolio-provider";
import { BookOpen, GraduationCap, Award } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
export function ResearchTabs() {
  const { content } = usePortfolio();
  const { credentials, research, profile } = content;
  return (
    <Tabs defaultValue="research" className="research-tabs">
      <TabsList className="research-tab-list">
        <TabsTrigger value="research">
          <BookOpen size={16} />
          <Copy text={"Research & writing"} />
        </TabsTrigger>
        <TabsTrigger value="teaching">
          <GraduationCap size={17} />
          <Copy text={"Teaching"} />
        </TabsTrigger>
        <TabsTrigger value="credentials">
          <Award size={16} />
          <Copy text={"Credentials"} />
        </TabsTrigger>
      </TabsList>
      <TabsContent value="research" className="research-tab-content">
        <div className="research-grid">
          {research.map((item, i) => (
            <article className="research-card" key={item.title}>
              <div className="research-card-top">
                <span className="eyebrow">{item.type}</span>
                <span className="research-index">
                  <Copy text={"0"} />
                  {i + 1}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <div className="research-footnote">
          <p>
            <Copy
              text={
                "Spatial statistics, public health, energy, and socio-economic research."
              }
            />
          </p>
          <a href={profile.faculty} target="_blank" rel="noreferrer">
            <Copy text={"Lincoln University faculty directory"} />
          </a>
        </div>
      </TabsContent>
      <TabsContent value="teaching" className="research-tab-content">
        <div className="teaching-grid">
          <article>
            <span className="eyebrow">
              <Copy text={"ACADEMIC LEADERSHIP"} />
            </span>
            <h3>
              <Copy text={"Building places"} />
              <br />
              <Copy text={"where ideas grow."} />
            </h3>
            <p>
              <Copy
                text={
                  "Six years of department leadership, launching an undergraduate Statistics program, establishing computing labs, recruiting faculty, and developing core teaching materials."
                }
              />
            </p>
            <div className="teaching-stat">
              <strong>
                <Copy text={"12+"} />
              </strong>
              <span>
                <Copy text={"weekly credit hours taught,"} />
                <br />
                <Copy text={"as documented in the résumé"} />
              </span>
            </div>
          </article>
          <div className="teaching-details">
            <div>
              <h4>
                <Copy text={"Courses & mentorship"} />
              </h4>
              <p>
                <Copy
                  text={
                    "Biostatistics, econometrics, spatial statistics, regression, mathematics, computer science, and programming in R, SAS, Stata, and SPSS. Graduate mentorship in statistical software and analytical methods."
                  }
                />
              </p>
            </div>
            <div>
              <h4>
                <Copy text={"Practical learning"} />
              </h4>
              <p>
                <Copy
                  text={
                    "Graduate data science curricula, accessible lab guides, non-code manuals, and workshops for research staff and water-quality management teams."
                  }
                />
              </p>
            </div>
            <div>
              <h4>
                <Copy text={"International exchange"} />
              </h4>
              <p>
                <Copy
                  text={
                    "Visiting-scholar seminar presentations at KU Leuven, Belgium, and HTW Berlin, Germany, connecting analytical research with an international academic community."
                  }
                />
              </p>
            </div>
            <div>
              <h4>
                <Copy text={"Applied analysis & ongoing learning"} />
              </h4>
              <p>
                <Copy
                  text={
                    "Exploratory work with public-health, esophageal-cancer, Titanic, infectious-disease, economic, and industry datasets in R, Python, and SQL. Coursework includes Harvard?s dslabs, Davidson?s DVDrental and AdventureWorks datasets, and Excel-based marketing analytics."
                  }
                />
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
