export const profile = {
  name: "Bedanie G. Bulty",
  title: "Statistician · Data Scientist · Educator",
  location: "Missouri, United States",
  email: "bultyb@lincolnu.edu",
  personalEmail: "bgbulty@gmail.com",
  linkedin: "https://www.linkedin.com/in/bedanie-g-bulty-ph-d-286b7b231/",
  github: "https://github.com/bbulty25/myrepo1",
  faculty:
    "https://www.lincolnu.edu/cooperative-extension-and-research/cooperative-research/faculty-and-staff.html",
};
export const expertise = [
  {
    number: "01",
    title: "Statistics & inference",
    description:
      "Rigorous methods for asking better questions and drawing meaningful conclusions.",
    skills: [
      "Bayesian estimation",
      "Regression",
      "Experimental design",
      "Hypothesis testing",
      "Sampling",
      "Time series",
      "Parametric & non-parametric methods",
    ],
  },
  {
    number: "02",
    title: "AI & machine learning",
    description:
      "Turning complex datasets into predictive models and actionable understanding.",
    skills: [
      "Random forests",
      "SVM",
      "Gradient boosting",
      "Classification",
      "Clustering",
      "PCA",
      "Simulation",
      "Big data modeling",
    ],
  },
  {
    number: "03",
    title: "Spatial & environmental analytics",
    description:
      "Understanding the relationships between people, places, and a changing environment.",
    skills: [
      "Spatial statistics",
      "Spatiotemporal models",
      "Spatial mapping",
      "Interpolation",
      "Wind forecasting",
      "Water-quality analytics",
    ],
  },
  {
    number: "04",
    title: "Programming & data systems",
    description:
      "Building dependable workflows, from data collection to reproducible analysis.",
    skills: [
      "R",
      "Python",
      "SQL / BigQuery",
      "SAS",
      "Stata",
      "SPSS",
      "RDBMS",
      "API pipelines",
      "KoBoToolbox",
    ],
    additional:
      "Additional experience with C++, JavaScript, Visual Basic, Pascal, and Fortran.",
  },
  {
    number: "05",
    title: "Visualization & communication",
    description:
      "Making evidence accessible through thoughtful visual stories and interactive tools.",
    skills: [
      "ggplot2",
      "Matplotlib",
      "Shiny",
      "Power BI",
      "Flexdashboard",
      "R Markdown",
      "Excel",
      "LaTeX",
    ],
  },
  {
    number: "06",
    title: "Teaching & strategic consulting",
    description:
      "Helping students, research teams, and organizations put analytical thinking into practice.",
    skills: [
      "Curriculum development",
      "Graduate mentorship",
      "Biostatistics",
      "Econometrics",
      "Feasibility analysis",
      "Quality assurance",
      "Strategic planning",
    ],
  },
];
export const experience = [
  {
    id: "lincoln",
    period: "JUN 2026 — PRESENT",
    role: "Postdoctoral Research Associate",
    organization: "Lincoln University",
    location: "Missouri, USA",
    category: "Research",
    description:
      "Applied AI and machine learning research, with a focus on survey data and graduate data science education.",
    details: [
      "Applied random forests, support vector machines, and gradient boosting to survey datasets and response-rate trends.",
      "Used PCA dimensionality reduction and nonresponse adjustment models in statistical analysis.",
      "Designed graduate data science curricula, detailed lab guides, and non-code manuals for students.",
    ],
  },
  {
    id: "daps",
    period: "2025 — 2026",
    role: "Research & Strategy Developer",
    organization: "DAPS",
    location: "Maryland, USA",
    category: "Consulting",
    description:
      "Connected research strategy, data platforms, and advanced analytics across environmental and technology initiatives.",
    details: [
      "Evaluated Ethiopia’s Technology Development & Transfer infrastructure, policies, and legal frameworks, designing methodologies to assess system effectiveness.",
      "Built an interactive platform integrating multiple water-quality data sources through API pipelines.",
      "Analyzed trends, anomalies, and contaminant patterns in DC watersheds and delivered technical workshops for water-quality teams.",
    ],
  },
  {
    id: "ovid",
    period: "OCT 2023 — MAY 2024",
    role: "Market Research & Feasibility Analyst",
    organization: "OVID Real Estate",
    location: "Ethiopia",
    category: "Consulting",
    description:
      "Used statistical forecasting and financial feasibility analysis to inform business strategy.",
    details: [
      "Built regression, classification, and time-series models in R and SPSS for executive reporting.",
      "Analyzed cash flows and financial metrics in Excel to evaluate business feasibility.",
      "Developed six business proposals and capability matrices within seven months, plus a three-month supply-chain integration strategy.",
    ],
  },
  {
    id: "eces",
    period: "AUG 2022 — MAY 2023",
    role: "Consultant Statistician",
    organization: "ECES & UNDP",
    location: "Ethiopia",
    category: "Consulting",
    description:
      "Statistical design and quality assurance for a pilot digitization and voter-registration audit.",
    details: [
      "Authored project proposals and designed stratified random sampling from Voters List Books.",
      "Planned analytical units and probability proportional to size (PPS) sampling methodologies.",
      "Conducted exploratory analysis, association testing, Spearman correlation, and tool-validity testing.",
    ],
  },
  {
    id: "consultancy",
    period: "SEP 2021 — MAY 2024",
    role: "CEO & Statistical Consultant",
    organization: "Independent consultancy",
    location: "Ethiopia",
    category: "Consulting",
    description:
      "Led research projects and analytical consulting, from study design to team training.",
    details: [
      "Supervised research and selected analytical models appropriate to each data structure.",
      "Managed field data collection with KoBoToolbox and performed forecasting, ANOVA, and linear/logistic regression.",
      "Trained researchers and staff in R, Stata, SAS, SPSS, research methods, and data management.",
    ],
  },
  {
    id: "ministry",
    period: "SEP 2017 — DEC 2020",
    role: "Senior Statistician",
    organization: "Ministry of Planning & Development",
    location: "Ethiopia",
    category: "Research",
    description:
      "Supported national planning with survey design, economic modeling, and dependable data infrastructure.",
    details: [
      "Developed survey instruments, supervised data entry, and compiled and cleaned national datasets.",
      "Conducted econometric modeling, statistical inference, and national GDP indicator analysis in Stata.",
      "Formulated a five-year strategic plan for the statistics unit and built a centralized Planning Commission database.",
    ],
  },
  {
    id: "universities",
    period: "SEP 2008 — JAN 2015",
    role: "Senior Lecturer & Department Chair",
    organization: "Ambo & Jimma Universities",
    location: "Ethiopia",
    category: "Teaching",
    description:
      "Built academic programs, taught quantitative disciplines, and mentored the next generation of researchers.",
    details: [
      "Served as Department Chair for six years, launched an undergraduate Statistics program, established computing labs, and recruited faculty.",
      "Taught biostatistics, econometrics, spatial statistics, regression, and statistical programming; authored core instructional materials.",
      "Conducted spatial and public-health studies and led committees evaluating research methodology, feasibility, and grant proposals.",
    ],
  },
];
export type Project = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: "Environment" | "Research" | "Consulting";
  image: string;
  imageAlt: string;
  tags: string[];
  context: string;
  approach: string[];
  contribution: string;
  organization: string;
};
export const projects: Project[] = [
  {
    slug: "watershed-intelligence",
    number: "01",
    title: "A clearer picture of water quality",
    subtitle: "Data integration & environmental intelligence",
    category: "Environment",
    image: "/images/water.jpg",
    imageAlt: "A forested landscape surrounding a clear body of water",
    tags: ["API pipelines", "Statistical analysis", "Visualization"],
    organization: "DAPS · DC watershed initiatives",
    context:
      "Water-quality management depends on bringing together information from different sources. At DAPS, Bedanie worked on data integration and advanced analytics to help teams understand conditions across Washington, DC watersheds.",
    approach: [
      "Built an interactive platform connecting multiple water-quality sources through API pipelines.",
      "Applied checks for data accuracy, completeness, and consistency before analysis.",
      "Performed statistical and computational analysis to identify trends, anomalies, and contaminant patterns.",
      "Designed and delivered workshops on data integration, analytics, and visualization for management teams.",
    ],
    contribution:
      "Connected platform engineering, environmental analysis, and technical training in a workflow designed to make water-quality evidence more usable. His wider project work also included authoring an RFP for an AI/ML data integration platform for watershed monitoring.",
  },
  {
    slug: "wind-spatiotemporal-modeling",
    number: "02",
    title: "Finding patterns in the wind",
    subtitle: "Spatial statistics & renewable energy",
    category: "Environment",
    image: "/images/wind.jpg",
    imageAlt: "Wind turbines across a green landscape at sunset",
    tags: ["R", "Spatial statistics", "Forecasting"],
    organization: "Research · Ethiopia",
    context:
      "Wind varies across both geography and time. Bedanie’s research investigates those dependencies to support meteorological analysis and wind-speed forecasting in Ethiopia.",
    approach: [
      "Analyzed national meteorological and wind datasets in R and RStudio.",
      "Used spatial mapping and interpolation to investigate geographic patterns.",
      "Applied dynamic spatiotemporal models and spatial panel autoregressive analysis.",
      "Shared work on spatiotemporal wind-speed forecasting through conference contributions and seminars.",
    ],
    contribution:
      "Brought spatial and temporal dependencies into a unified statistical perspective, with research contributions spanning forecasting, mapping, and scientific communication.",
  },
  {
    slug: "survey-machine-learning",
    number: "03",
    title: "Learning from the missing responses",
    subtitle: "Machine learning & survey methodology",
    category: "Research",
    image: "/images/survey.svg",
    imageAlt:
      "Abstract statistical scatterplot with observed points and a fitted curve",
    tags: ["Machine learning", "PCA", "Survey data"],
    organization: "Lincoln University · Missouri",
    context:
      "Survey response patterns can shape what researchers learn from a dataset. As a postdoctoral research associate, Bedanie applies statistical and machine learning methods to survey datasets and response-rate trends.",
    approach: [
      "Applied random forests, support vector machines, and gradient boosting.",
      "Used principal component analysis to explore lower-dimensional representations.",
      "Worked with nonresponse adjustment models and response-rate trends.",
      "Translated data science methods into graduate curricula and accessible laboratory guides.",
    ],
    contribution:
      "Combined methodological research with practical teaching, connecting predictive techniques to survey analysis and graduate-level learning.",
  },
  {
    slug: "electoral-sampling",
    number: "04",
    title: "Building confidence through sampling",
    subtitle: "Electoral auditing & statistical design",
    category: "Consulting",
    image: "/images/sampling.svg",
    imageAlt:
      "Abstract sampling diagram highlighting selected units from a structured population",
    tags: ["Stratified sampling", "PPS", "Quality assurance"],
    organization: "ECES & UNDP · Ethiopia",
    context:
      "A pilot digitization and voter-registration audit required a statistically grounded approach to selecting records and evaluating data quality. Bedanie provided technical consulting for ECES and UNDP.",
    approach: [
      "Authored proposals and implemented stratified random sampling from Voters List Books.",
      "Designed analytical units and probability proportional to size sampling frameworks.",
      "Conducted exploratory data analysis, association testing, and Spearman correlation.",
      "Evaluated tool validity and prepared statistical documentation.",
    ],
    contribution:
      "Established sampling and analytical procedures that supported a structured examination of voter-registration records and the pilot digitization process.",
  },
  {
    slug: "market-feasibility",
    number: "05",
    title: "Turning market signals into strategy",
    subtitle: "Forecasting & business feasibility",
    category: "Consulting",
    image: "/images/market.svg",
    imageAlt: "Abstract analytical chart with layered market trend lines",
    tags: ["R & SPSS", "Time series", "Financial analysis"],
    organization: "OVID Real Estate · Ethiopia",
    context:
      "At OVID Real Estate, Bedanie used market research, predictive modeling, and feasibility studies to help leadership evaluate business opportunities.",
    approach: [
      "Fit regression, classification, and time-series models in R and SPSS.",
      "Visualized market trends and forecast business outcomes for leadership.",
      "Evaluated cash flows and financial metrics through Excel-based feasibility studies.",
      "Developed six business proposals and capability matrices within seven months, alongside a three-month supply-chain integration strategy.",
    ],
    contribution:
      "Combined statistical evidence and financial analysis into concrete planning materials, business proposals, and operational recommendations.",
  },
  {
    slug: "national-field-research",
    number: "06",
    title: "Evidence from the field",
    subtitle: "Survey operations & public-interest research",
    category: "Research",
    image: "/images/field.jpg",
    imageAlt: "Sunlight falling across a cultivated agricultural landscape",
    tags: ["Study design", "Field surveys", "Predictive analytics"],
    organization: "Project work · 2013–2025",
    context:
      "Across national and international initiatives, Bedanie has worked as a researcher, statistician, data analyst, and survey supervisor on socio-economic, institutional, and agricultural studies in Ethiopia.",
    approach: [
      "Designed sampling frameworks and sample-size calculations for public and institutional projects.",
      "Served as principal investigator or senior researcher on baseline assessment and forecasting initiatives.",
      "Managed qualitative and quantitative surveys, key-informant interviews, and structured questionnaires.",
      "Applied regression and predictive analysis across socio-economic and agricultural research.",
    ],
    contribution:
      "Supported the full research lifecycle, from proposal and study design through field operations, analysis, and reporting. His résumé lists project work involving ILRI, Save the Children, UNICEF, MOLSA, and PSNP, among other organizations and initiatives.",
  },
];
export const education = [
  {
    degree: "Doctor of Philosophy",
    subject: "Statistics · Biostatistics",
    institution: "Addis Ababa University",
    dates: "2016 — 2024",
  },
  {
    degree: "Master of Science",
    subject: "Statistics",
    institution: "Addis Ababa University",
    dates: "2006 — 2008",
  },
  {
    degree: "Bachelor of Science",
    subject: "Mathematics",
    institution: "Addis Ababa University",
    dates: "1998 — 2001",
  },
];
export const credentials = [
  {
    title: "Responsible Conduct of Research",
    issuer: "CITI Program · Physical Science RCR",
    date: "October 2026",
  },
  {
    title: "Professional Development",
    issuer: "Lincoln University",
    date: "August 2026",
  },
  {
    title: "AI Fundamentals & Data Analysis",
    issuer: "Udacity · Coursework & certifications",
    date: "2024–2025",
  },
  {
    title: "Data Science & R",
    issuer: "HarvardX · Coursework & certifications",
    date: "2024–2025",
  },
  {
    title: "Python Basics & SQL",
    issuer: "IBM & DavidsonX · Coursework & certifications",
    date: "2024–2025",
  },
  {
    title: "Statistical Software & Research Methods",
    issuer: "Addis Ababa University · Jimma University · VLIR-IUC",
    date: "Professional training",
  },
  {
    title: "IT, Web Development & Research Ethics",
    issuer: "HTML, CSS, JavaScript, ASP.NET · A+ · CDC IRB training",
    date: "Additional training",
  },
];
export const research = [
  {
    type: "Published research",
    title: "Spatial statistics, energy & public health",
    description:
      "Research contributions spanning spatial statistics, energy modeling, health, and socio-economic studies. Publication venues listed in the résumé include Spatial Statistics, SINET: Ethiopian Journal of Science, and the American Journal of Business and Management.",
  },
  {
    type: "Manuscripts under review",
    title: "People, land & forest farming",
    description:
      "Two manuscripts listed as under review examine landowner behavioral prediction and forest-farming adoption in Missouri.",
  },
  {
    type: "Conferences & seminars",
    title: "Spatiotemporal wind forecasting",
    description:
      "Conference abstracts on wind-speed forecasting, alongside seminars on epidemiological analytics and statistical modeling. International seminar experience includes KU Leuven and HTW Berlin.",
  },
  {
    type: "Books & learning materials",
    title: "Knowledge made accessible",
    description:
      "A published agricultural entomology book, plus university teaching modules in Fundamentals of Biostatistics, Introduction to Statistics, and Basic Mathematics.",
  },
];
