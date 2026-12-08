
import React, { useMemo, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Smartphone,
  BrainCircuit,
  ShoppingBag,
  Building2,
  Cloud,
  Search,
  Sparkles,
  Layers3,
  MoveRight,
  CheckCircle2,
  Lightbulb,
  ShieldCheck,
  Zap,
} from "lucide-react";

import "../styles/Portfolio.css";

/* =========================================================
   PROJECT DATA
========================================================= */

const projects = [
  {
    id: 1,
    slug: "terraform-timesheet-application",
    title: "Terraform Timesheet Application",
    category: "Enterprise Software",
    industry: "Information Technology",
    type: "Web Application",
    description:
      "A timesheet management solution designed to simplify time tracking, approvals, reporting, and day-to-day workforce operations.",
    tags: ["Workflow Automation", "Reporting", "Web App"],
    icon: Layers3,
    visual: "timesheet",
    image: "/images/portfolio/terraform-timesheet.png",
    number: "01",
  },
  {
    id: 2,
    slug: "job-portal-website-development",
    title: "Job Portal Website Development",
    category: "Web Development",
    industry: "Human Resources",
    type: "Web Platform",
    description:
      "A recruitment platform that helps employers publish opportunities and enables candidates to discover and apply for relevant jobs.",
    tags: ["Job Search", "Recruitment", "Web Platform"],
    icon: Building2,
    visual: "jobs",
    image: "/images/portfolio/job-portal-website.png",
    number: "02",
  },
  {
    id: 3,
    slug: "career-counseling-portal",
    title: "Career Counseling Portal",
    category: "Web Development",
    industry: "Human Resources",
    type: "Web Portal",
    description:
      "A digital career guidance experience connecting people with career resources, counseling, and professional development support.",
    tags: ["Career Guidance", "Portal", "User Experience"],
    icon: BrainCircuit,
    visual: "career",
    image: "/images/portfolio/career-counseling-portal.png",
    number: "03",
  },
  {
    id: 4,
    slug: "performance-appraisal-system",
    title: "Performance Appraisal System",
    category: "Enterprise Software",
    industry: "Information Technology",
    type: "Management System",
    description:
      "A structured performance management system to support employee reviews, evaluation workflows, and performance visibility.",
    tags: ["HRMS", "Analytics", "Automation"],
    icon: Layers3,
    visual: "performance",
    image: "/images/portfolio/performance-appraisal.png",
    number: "04",
  },
  {
    id: 5,
    slug: "job-finder-app-development",
    title: "Job Finder App Development",
    category: "Mobile Applications",
    industry: "Human Resources",
    type: "Mobile App",
    description:
      "A mobile-first job discovery experience that makes it easier for candidates to explore roles and manage applications.",
    tags: ["Mobile", "Job Discovery", "Applications"],
    icon: Smartphone,
    visual: "mobile",
    image: "/images/portfolio/job-finder-app.png",
    number: "05",
  },
  {
    id: 6,
    slug: "data-and-analytics-website",
    title: "Data And Analytics Website",
    category: "AI & Data",
    industry: "Information Technology",
    type: "Analytics Platform",
    description:
      "A data-focused digital platform presenting analytics capabilities, reporting workflows, and actionable business information.",
    tags: ["Data Analytics", "Dashboards", "Insights"],
    icon: BrainCircuit,
    visual: "analytics",
    image: "/images/portfolio/data-analytics-website.png",
    number: "06",
  },
  {
    id: 7,
    slug: "hrms-app-development-services",
    title: "HRMS App Development Services",
    category: "Enterprise Software",
    industry: "Human Resources",
    type: "Enterprise App",
    description:
      "A human resource management experience supporting core employee and organizational processes.",
    tags: ["HRMS", "Employee Management", "Enterprise"],
    icon: Building2,
    visual: "hrms",
    image: "/images/portfolio/hrms-app-services.png",
    number: "07",
  },
  {
    id: 8,
    slug: "team-collaboration-app",
    title: "Team Collaboration App",
    category: "Mobile Applications",
    industry: "Information Technology",
    type: "Collaboration App",
    description:
      "A collaborative digital workspace concept focused on helping teams communicate and coordinate their work.",
    tags: ["Collaboration", "Productivity", "Mobile"],
    icon: Smartphone,
    visual: "team",
    image: "/images/portfolio/team-collaboration-app.png",
    number: "08",
  },
  {
    id: 9,
    slug: "sharepoint-migration",
    title: "SharePoint Migration",
    category: "Cloud Solutions",
    industry: "Information Technology",
    type: "Cloud Solution",
    description:
      "A SharePoint migration project focused on moving business content and collaboration workflows to a modern environment.",
    tags: ["SharePoint", "Migration", "Microsoft 365"],
    icon: Cloud,
    visual: "cloud",
    image: "/images/portfolio/sharepoint-migration.png",
    number: "09",
  },
  {
    id: 10,
    slug: "sharepoint-power-platform",
    title: "SharePoint Power Platform",
    category: "Cloud Solutions",
    industry: "Information Technology",
    type: "Business Automation",
    description:
      "A business solution combining SharePoint and Power Platform capabilities to support connected digital workflows.",
    tags: ["Power Platform", "SharePoint", "Automation"],
    icon: Code2,
    visual: "power",
    image: "/images/portfolio/sharepoint-power-platform.png",
    number: "10",
  },
  {
    id: 11,
    slug: "fitness-app-development",
    title: "Fitness App Development",
    category: "Mobile Applications",
    industry: "Healthcare",
    type: "Mobile App",
    description:
      "A fitness application concept designed around accessible digital experiences for health and activity-related journeys.",
    tags: ["Fitness", "Mobile", "Wellness"],
    icon: Smartphone,
    visual: "fitness",
    image: "/images/portfolio/fitness-app.png",
    number: "11",
  },
  {
    id: 12,
    slug: "covid-tracking-app",
    title: "COVID Tracking App",
    category: "Mobile Applications",
    industry: "Healthcare",
    type: "Mobile App",
    description:
      "A mobile application project focused on presenting COVID-related tracking information in a clear digital experience.",
    tags: ["Healthcare", "Tracking", "Mobile"],
    icon: Smartphone,
    visual: "health",
    image: "/images/portfolio/covid-tracking-app.png",
    number: "12",
  },
  {
    id: 13,
    slug: "health-mobile-app-development",
    title: "Health Mobile App Development",
    category: "Mobile Applications",
    industry: "Healthcare",
    type: "Mobile App",
    description:
      "A healthcare-focused mobile experience designed to make health-related information and services easier to access.",
    tags: ["Healthcare", "Mobile", "Digital Experience"],
    icon: Smartphone,
    visual: "health",
    image: "/images/portfolio/health-mobile-app.png",
    number: "13",
  },
  {
    id: 14,
    slug: "adani-health-and-safety-app",
    title: "Adani Health And Safety-App",
    category: "Enterprise Software",
    industry: "Enterprise",
    type: "Safety Application",
    description:
      "A workplace health and safety application project for supporting digital safety-related processes.",
    tags: ["Safety", "Enterprise", "Application"],
    icon: Building2,
    visual: "safety",
    image: "/images/portfolio/adani-health-safety-app.png",
    number: "14",
  },
  {
    id: 15,
    slug: "medicine-delivery-app",
    title: "Medicine Delivery App",
    category: "E-commerce",
    industry: "Healthcare",
    type: "Commerce App",
    description:
      "A medicine delivery application concept focused on a convenient digital ordering and delivery journey.",
    tags: ["E-commerce", "Healthcare", "Delivery"],
    icon: ShoppingBag,
    visual: "commerce",
    image: "/images/portfolio/medicine-delivery-app.png",
    number: "15",
  },
];

/* =========================================================
   CATEGORY CONFIGURATION
   Each category has its own page heading and content.
========================================================= */

const categoryPages = {
  "web-development": {
    title: "Web Development",
    eyebrow: "DIGITAL EXPERIENCES",
    heading: "Websites and platforms built for your next stage of growth.",
    description:
      "We create responsive websites, business portals, and powerful web platforms that help organizations deliver better digital experiences.",
    intro:
      "From business websites to feature-rich platforms, our web development work brings together usability, performance, and thoughtful engineering.",
    icon: Code2,
    benefits: [
      {
        icon: Lightbulb,
        title: "User-focused design",
        description:
          "Clear interfaces designed around real user needs and business goals.",
      },
      {
        icon: Zap,
        title: "Performance-driven",
        description:
          "Responsive and reliable experiences built for modern devices.",
      },
      {
        icon: ShieldCheck,
        title: "Built to grow",
        description:
          "Flexible web solutions designed to support future improvements.",
      },
    ],
  },

  "mobile-applications": {
    title: "Mobile Applications",
    eyebrow: "MOBILE INNOVATION",
    heading: "Mobile experiences that keep your business connected.",
    description:
      "We build intuitive mobile application experiences that make services, information, and everyday tasks accessible on the move.",
    intro:
      "Our mobile application projects focus on convenience, usability, and experiences that help people connect with digital services.",
    icon: Smartphone,
    benefits: [
      {
        icon: Smartphone,
        title: "Mobile-first experiences",
        description:
          "Interfaces designed around the way people use their mobile devices.",
      },
      {
        icon: Zap,
        title: "Smooth interactions",
        description:
          "Thoughtful application flows that make everyday tasks easier.",
      },
      {
        icon: ShieldCheck,
        title: "Reliable foundations",
        description:
          "Structured application experiences designed with reliability in mind.",
      },
    ],
  },

  "enterprise-software": {
    title: "Enterprise Software",
    eyebrow: "BUSINESS TECHNOLOGY",
    heading: "Smarter software for complex business operations.",
    description:
      "We develop business applications and enterprise systems that help teams manage workflows, improve visibility, and simplify operations.",
    intro:
      "Enterprise software should make work clearer, not more complicated. Our projects focus on practical systems for people, processes, and organizations.",
    icon: Building2,
    benefits: [
      {
        icon: Layers3,
        title: "Connected workflows",
        description:
          "Bring business activities and operational processes into structured systems.",
      },
      {
        icon: BrainCircuit,
        title: "Better visibility",
        description:
          "Support informed decisions with organized information and reporting.",
      },
      {
        icon: ShieldCheck,
        title: "Business-ready systems",
        description:
          "Solutions designed around organizational needs and operational reliability.",
      },
    ],
  },

  "ai-data": {
    title: "AI & Data",
    eyebrow: "INTELLIGENCE & INSIGHTS",
    heading: "Turn business information into meaningful insights.",
    description:
      "We create data-focused digital experiences that help businesses organize information, understand performance, and make informed decisions.",
    intro:
      "Useful data experiences make complex information easier to understand. We focus on presenting insights through clear digital platforms and reporting experiences.",
    icon: BrainCircuit,
    benefits: [
      {
        icon: BrainCircuit,
        title: "Data-driven thinking",
        description:
          "Structure information to make business insights easier to explore.",
      },
      {
        icon: Layers3,
        title: "Clear reporting",
        description:
          "Present important information through organized digital experiences.",
      },
      {
        icon: Zap,
        title: "Actionable insights",
        description:
          "Help teams move from information toward better-informed decisions.",
      },
    ],
  },

  "cloud-solutions": {
    title: "Cloud Solutions",
    eyebrow: "CONNECTED TECHNOLOGY",
    heading: "Modern cloud solutions for connected organizations.",
    description:
      "We help businesses modernize collaboration, streamline information access, and connect their digital workflows through cloud technologies.",
    intro:
      "Cloud solutions can make collaboration and information management more accessible. Our work focuses on practical business solutions and connected digital environments.",
    icon: Cloud,
    benefits: [
      {
        icon: Cloud,
        title: "Cloud modernization",
        description:
          "Move toward modern digital environments and connected platforms.",
      },
      {
        icon: Layers3,
        title: "Connected collaboration",
        description:
          "Make business information and workflows easier to access.",
      },
      {
        icon: ShieldCheck,
        title: "Structured migration",
        description:
          "Approach platform transitions with a focus on continuity and organization.",
      },
    ],
  },

  "e-commerce": {
    title: "E-commerce",
    eyebrow: "DIGITAL COMMERCE",
    heading: "Digital commerce experiences designed around customers.",
    description:
      "We create digital commerce experiences that help customers discover products, explore services, and complete convenient online journeys.",
    intro:
      "A good commerce experience makes every step feel straightforward. We focus on digital journeys that connect product discovery, ordering, and customer convenience.",
    icon: ShoppingBag,
    benefits: [
      {
        icon: ShoppingBag,
        title: "Convenient journeys",
        description:
          "Make product discovery and digital ordering easier to navigate.",
      },
      {
        icon: Smartphone,
        title: "Responsive experiences",
        description:
          "Create shopping experiences that work across modern devices.",
      },
      {
        icon: Zap,
        title: "Simplified interactions",
        description:
          "Keep important customer actions clear and easy to follow.",
      },
    ],
  },
};

const categories = [
  { label: "All Projects", slug: "" },
  { label: "Web Development", slug: "web-development" },
  { label: "Mobile Applications", slug: "mobile-applications" },
  { label: "Enterprise Software", slug: "enterprise-software" },
  { label: "AI & Data", slug: "ai-data" },
  { label: "Cloud Solutions", slug: "cloud-solutions" },
  { label: "E-commerce", slug: "e-commerce" },
];

/* =========================================================
   REUSABLE PROJECT CARD
========================================================= */

function ProjectCard({ project }) {
  const ProjectIcon = project.icon;

  return (
    <article className="portfolio-project-card" key={project.id}>
      <Link
        to={`/portfolio/${project.slug}`}
        className={`project-visual visual-${project.visual}`}
      >
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="project-visual-img"
          loading="lazy"
        />

        <div className="project-visual-top">
          <span>FIREVY / WORK</span>
          <span>{project.number}</span>
        </div>

        <div className="project-visual-icon" aria-hidden="true">
          <ProjectIcon size={20} />
        </div>
      </Link>

      <div className="project-card-content">
        <div className="project-card-meta">
          <span>{project.category}</span>
          <span>{project.industry}</span>
        </div>

        <h3>
          <Link
            to={`/portfolio/${project.slug}`}
            className="project-title-link"
          >
            {project.title}
          </Link>
        </h3>

        <p>{project.description}</p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <Link to="/contact" className="project-card-link">
          Discuss a similar project <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}

/* =========================================================
   MAIN PORTFOLIO COMPONENT
========================================================= */

const Portfolio = () => {
  // App.jsx uses the route: /portfolio/:category
  const { category: slug } = useParams();

  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  const selectedProject = useMemo(
    () => projects.find((project) => project.slug === slug),
    [slug]
  );

  const categoryPage = slug ? categoryPages[slug] : null;

  const activeCategory = categoryPage?.title || "All Projects";

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All Projects" ||
        project.category === activeCategory;

      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !search ||
        project.title.toLowerCase().includes(search) ||
        project.description.toLowerCase().includes(search) ||
        project.industry.toLowerCase().includes(search) ||
        project.tags.some((tag) =>
          tag.toLowerCase().includes(search)
        );

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const handleCategorySelect = (categorySlug) => {
    setSearchTerm("");

    navigate(
      categorySlug
        ? `/portfolio/${categorySlug}`
        : "/portfolio"
    );

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* =======================================================
     INDIVIDUAL PROJECT DETAIL PAGE
  ======================================================= */

  if (selectedProject) {
    const ProjectIcon = selectedProject.icon;

    const projectCategorySlug = categories.find(
      (category) => category.label === selectedProject.category
    )?.slug;

    return (
      <main className="firevy-portfolio">
        <section className="portfolio-detail-section">
          <div className="container">
            <div className="portfolio-detail-nav">
              <Link to="/portfolio" className="portfolio-back-link">
                <ArrowLeft size={16} />
                Back to all projects
              </Link>

              {projectCategorySlug && (
                <Link
                  to={`/portfolio/${projectCategorySlug}`}
                  className="portfolio-category-pill"
                >
                  {selectedProject.category}
                </Link>
              )}
            </div>

            <div className="portfolio-detail-grid">
              <div className="portfolio-detail-visual">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} preview`}
                />

                <span className="detail-visual-badge">
                  <ProjectIcon size={18} />
                  {selectedProject.type}
                </span>
              </div>

              <div className="portfolio-detail-body">
                <div className="portfolio-eyebrow">
                  <span className="eyebrow-dot" />
                  {selectedProject.category} · {selectedProject.industry}
                </div>

                <h1>{selectedProject.title}</h1>

                <p>{selectedProject.description}</p>

                <div className="project-tags">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="portfolio-detail-actions">
                  <Link to="/contact" className="portfolio-primary-btn">
                    Discuss a similar project
                    <ArrowUpRight size={18} />
                  </Link>

                  <Link to="/portfolio" className="portfolio-text-link">
                    Explore all projects
                    <MoveRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }

  /* =======================================================
     DEDICATED CATEGORY PAGE
  ======================================================= */

  if (categoryPage) {
    const CategoryIcon = categoryPage.icon;

    return (
      <main className="firevy-portfolio category-portfolio-page">
        <section className="portfolio-hero category-portfolio-hero">
          <div className="portfolio-hero-grid" />

          <div className="container">
            <div className="category-hero-layout">
              <div className="portfolio-hero-content">
                <Link to="/portfolio" className="portfolio-back-link">
                  <ArrowLeft size={16} />
                  All projects
                </Link>

                <div className="portfolio-eyebrow">
                  <span className="eyebrow-dot" />
                  {categoryPage.eyebrow}
                </div>

                <h1>
                  {categoryPage.heading}
                </h1>

                <p>{categoryPage.description}</p>

                <div className="portfolio-hero-actions">
                  <Link to="/contact" className="portfolio-primary-btn">
                    Start a Project
                    <ArrowUpRight size={18} />
                  </Link>

                  <a href="#category-projects" className="portfolio-text-link">
                    Explore projects
                    <MoveRight size={18} />
                  </a>
                </div>

                <div className="portfolio-hero-foot">
                  <span>
                    <strong>
                      {String(filteredProjects.length).padStart(2, "0")}
                    </strong>{" "}
                    featured projects
                  </span>

                  <span className="hero-foot-divider" />

                  <span>{categoryPage.title} by Firevy</span>
                </div>
              </div>

              <div className="category-hero-art">
                <div className="category-art-circle" />
                <div className="category-art-card">
                  <div className="category-art-icon">
                    <CategoryIcon size={42} />
                  </div>

                  <span>FIREVY / EXPERTISE</span>

                  <h2>{categoryPage.title}</h2>

                  <p>
                    Thoughtful design.
                    <br />
                    Reliable engineering.
                  </p>

                  <div className="category-art-bottom">
                    <span>IDEAS</span>
                    <span>DESIGN</span>
                    <span>BUILD</span>
                  </div>
                </div>

                <div className="category-art-float">
                  <Sparkles size={22} />
                  <span>Built for impact</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="portfolio-intro-strip">
          <div className="container">
            <div className="intro-strip-inner">
              <p>
                Technology with purpose.
                <br />
                <strong>Experiences that move business forward.</strong>
              </p>

              <span>{categoryPage.intro}</span>
            </div>
          </div>
        </section>

        <section className="category-benefits-section">
          <div className="container">
            <div className="portfolio-section-heading">
              <div>
                <div className="portfolio-eyebrow dark-eyebrow">
                  WHAT WE FOCUS ON
                </div>

                <h2>
                  Built around <span>what matters.</span>
                </h2>

                <p>
                  Our approach combines business understanding, thoughtful
                  design, and dependable technology.
                </p>
              </div>
            </div>

            <div className="category-benefits-grid">
              {categoryPage.benefits.map((benefit, index) => {
                const BenefitIcon = benefit.icon;

                return (
                  <article className="category-benefit-card" key={benefit.title}>
                    <div className="category-benefit-icon">
                      <BenefitIcon size={24} />
                    </div>

                    <span className="category-benefit-number">
                      0{index + 1}
                    </span>

                    <h3>{benefit.title}</h3>

                    <p>{benefit.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="portfolio-work-section category-projects-section"
          id="category-projects"
        >
          <div className="container">
            <div className="portfolio-section-heading">
              <div>
                <div className="portfolio-eyebrow dark-eyebrow">
                  OUR {categoryPage.title.toUpperCase()} WORK
                </div>

                <h2>
                  Selected <span>projects.</span>
                </h2>

                <p>
                  Explore the projects and digital experiences in this category.
                </p>
              </div>

              <div className="portfolio-project-count">
                <strong>
                  {String(filteredProjects.length).padStart(2, "0")}
                </strong>
                <span>PROJECTS SHOWN</span>
              </div>
            </div>

            <div className="portfolio-toolbar category-portfolio-toolbar">
              <div className="portfolio-filters">
                {categories.map((category) => (
                  <button
                    type="button"
                    key={category.slug}
                    className={
                      activeCategory === category.label
                        ? "filter-chip active"
                        : "filter-chip"
                    }
                    onClick={() => handleCategorySelect(category.slug)}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

              <label className="portfolio-search">
                <Search size={17} />

                <input
                  type="search"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  aria-label="Search projects"
                />
              </label>
            </div>

            {filteredProjects.length > 0 ? (
              <div className="portfolio-project-grid">
                {filteredProjects.map((project) => (
                  <ProjectCard project={project} key={project.id} />
                ))}
              </div>
            ) : (
              <div className="portfolio-empty">
                <Search size={28} />
                <h3>No matching projects</h3>
                <p>Try another search term.</p>

                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="portfolio-approach">
          <div className="container">
            <div className="approach-panel">
              <div className="approach-copy">
                <div className="portfolio-eyebrow">
                  THE FIREVY APPROACH
                </div>

                <h2>
                  Good technology starts with understanding{" "}
                  <span>what matters.</span>
                </h2>

                <p>
                  We bring business thinking, user-focused design, and
                  engineering together to create digital solutions with a
                  clear purpose.
                </p>

                <Link to="/process" className="portfolio-primary-btn">
                  Discover our process
                  <ArrowUpRight size={18} />
                </Link>
              </div>

              <div className="approach-steps">
                <div>
                  <b>01</b>
                  <span>
                    <strong>Understand</strong>
                    <small>We learn about your goals and challenges.</small>
                  </span>
                </div>

                <div>
                  <b>02</b>
                  <span>
                    <strong>Design</strong>
                    <small>We shape a clear and considered solution.</small>
                  </span>
                </div>

                <div>
                  <b>03</b>
                  <span>
                    <strong>Build</strong>
                    <small>We engineer, test, and refine the experience.</small>
                  </span>
                </div>

                <div>
                  <b>04</b>
                  <span>
                    <strong>Improve</strong>
                    <small>We help your solution evolve over time.</small>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <PortfolioCTA />
      </main>
    );
  }

  /* =======================================================
     ALL PROJECTS PAGE
  ======================================================= */

  return (
    <main className="firevy-portfolio">
      <section className="portfolio-hero">
        <div className="portfolio-hero-grid" />

        <div className="container">
          <div className="portfolio-hero-content">
            <div className="portfolio-eyebrow">
              <span className="eyebrow-dot" />
              OUR PORTFOLIO
            </div>

            <h1>
              Turning bold ideas into
              <span> meaningful digital experiences.</span>
            </h1>

            <p>
              Explore a selection of digital products and technology solutions
              that reflect our approach to thoughtful design, reliable
              engineering, and solving real business challenges.
            </p>

            <div className="portfolio-hero-actions">
              <Link to="/contact" className="portfolio-primary-btn">
                Start a Project
                <ArrowUpRight size={18} />
              </Link>

              <a href="#selected-work" className="portfolio-text-link">
                Explore our work
                <MoveRight size={18} />
              </a>
            </div>

            <div className="portfolio-hero-foot">
              <span>
                <strong>15</strong> featured projects
              </span>

              <span className="hero-foot-divider" />

              <span>Web · Mobile · Enterprise · Cloud</span>
            </div>
          </div>

          <div className="portfolio-hero-art" aria-hidden="true">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />

            <div className="art-main-card">
              <div className="art-card-top">
                <span className="art-window-dots">
                  <i />
                  <i />
                  <i />
                </span>

                <span className="art-label">DIGITAL INNOVATION</span>
              </div>

              <div className="art-main-heading">
                Ideas built
                <br />
                <b>for impact.</b>
              </div>

              <div className="art-chart">
                <span style={{ height: "36%" }} />
                <span style={{ height: "58%" }} />
                <span style={{ height: "46%" }} />
                <span style={{ height: "78%" }} />
                <span style={{ height: "64%" }} />
                <span style={{ height: "94%" }} />
              </div>

              <div className="art-card-bottom">
                <span>Strategy</span>
                <span>Design</span>
                <span>Technology</span>
              </div>
            </div>

            <div className="art-float-card float-code">
              <Code2 size={20} />
              <span>
                Clean code
                <br />
                <b>Built to scale</b>
              </span>
            </div>

            <div className="art-float-card float-spark">
              <Sparkles size={22} />
            </div>

            <div className="art-circle" />
          </div>
        </div>
      </section>

      <section className="portfolio-intro-strip">
        <div className="container">
          <div className="intro-strip-inner">
            <p>
              Technology with purpose.
              <br />
              <strong>Experiences that move business forward.</strong>
            </p>

            <span>
              Discover how we turn complex challenges into clear, useful
              digital solutions.
            </span>
          </div>
        </div>
      </section>

      <section className="portfolio-work-section" id="selected-work">
        <div className="container">
          <div className="portfolio-section-heading">
            <div>
              <div className="portfolio-eyebrow dark-eyebrow">
                SELECTED WORK
              </div>

              <h2>
                Explore our <span>projects.</span>
              </h2>

              <p>
                A look at the platforms, applications, and solutions in our
                portfolio.
              </p>
            </div>

            <div className="portfolio-project-count">
              <strong>
                {String(filteredProjects.length).padStart(2, "0")}
              </strong>
              <span>PROJECTS SHOWN</span>
            </div>
          </div>

          <div className="portfolio-toolbar">
            <div
              className="portfolio-filters"
              role="group"
              aria-label="Portfolio categories"
            >
              {categories.map((category) => (
                <button
                  type="button"
                  key={category.slug}
                  className={
                    activeCategory === category.label
                      ? "filter-chip active"
                      : "filter-chip"
                  }
                  onClick={() => handleCategorySelect(category.slug)}
                >
                  {category.label}
                </button>
              ))}
            </div>

            <label className="portfolio-search">
              <Search size={17} />

              <input
                type="search"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                aria-label="Search projects"
              />
            </label>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="portfolio-project-grid">
              {filteredProjects.map((project) => (
                <ProjectCard project={project} key={project.id} />
              ))}
            </div>
          ) : (
            <div className="portfolio-empty">
              <Search size={28} />
              <h3>No matching projects</h3>
              <p>Try another search term or choose a different category.</p>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  handleCategorySelect("");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="portfolio-approach">
        <div className="container">
          <div className="approach-panel">
            <div className="approach-copy">
              <div className="portfolio-eyebrow">
                THE FIREVY APPROACH
              </div>

              <h2>
                Good technology starts with understanding{" "}
                <span>what matters.</span>
              </h2>

              <p>
                We bring business thinking, user-focused design, and
                engineering together to create digital solutions with a
                clear purpose.
              </p>

              <Link to="/process" className="portfolio-primary-btn">
                Discover our process
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="approach-steps">
              <div>
                <b>01</b>
                <span>
                  <strong>Understand</strong>
                  <small>We learn about your goals and challenges.</small>
                </span>
              </div>

              <div>
                <b>02</b>
                <span>
                  <strong>Design</strong>
                  <small>We shape a clear and considered solution.</small>
                </span>
              </div>

              <div>
                <b>03</b>
                <span>
                  <strong>Build</strong>
                  <small>We engineer, test, and refine the experience.</small>
                </span>
              </div>

              <div>
                <b>04</b>
                <span>
                  <strong>Improve</strong>
                  <small>We help your solution evolve over time.</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PortfolioCTA />
    </main>
  );
};

/* =========================================================
   REUSABLE CTA
========================================================= */

function PortfolioCTA() {
  return (
    <section className="portfolio-cta">
      <div className="container">
        <div className="portfolio-cta-inner">
          <div>
            <div className="portfolio-eyebrow">
              HAVE A PROJECT IN MIND?
            </div>

            <h2>
              Let's create something
              <br />
              <span>worth remembering.</span>
            </h2>

            <p>
              Tell us what you're working on. We'll help you explore the next
              step.
            </p>
          </div>

          <Link to="/contact" className="portfolio-cta-button">
            Let's talk
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
