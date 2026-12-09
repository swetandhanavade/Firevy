
import React from "react";
import { Link, useParams } from "react-router";
import { ArrowUpRight, Search } from "lucide-react";
import "../styles/Portfolio.css";

const categories = [
  { name: "All Projects", slug: "all", number: "01", count: "47" },
  { name: "Web Development", slug: "web-development", number: "02", count: "18" },
  { name: "Mobile Applications", slug: "mobile-applications", number: "03", count: "08" },
  { name: "Enterprise Software", slug: "enterprise-software", number: "04", count: "06" },
  { name: "AI & Data", slug: "ai-data", number: "05", count: "05" },
  { name: "Cloud Solutions", slug: "cloud-solutions", number: "06", count: "04" },
  { name: "E-commerce", slug: "e-commerce", number: "07", count: "06" },
];

const projects = [
  {
    id: 1,
    title: "Smart Workforce Management",
    category: "Enterprise Software",
    slug: "enterprise-software",
    industry: "Information Technology",
    description: "A complete workforce management platform designed to simplify employee operations and improve productivity.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000",
    year: "2025",
  },
  {
    id: 2,
    title: "Modern Recruitment Platform",
    category: "Web Development",
    slug: "web-development",
    industry: "Human Resources",
    description: "A modern recruitment solution connecting companies with talented professionals through a seamless digital experience.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000",
    year: "2025",
  },
  {
    id: 3,
    title: "AI Powered Analytics",
    category: "AI & Data",
    slug: "ai-data",
    industry: "Artificial Intelligence",
    description: "An intelligent analytics platform that transforms complex business data into meaningful insights.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000",
    year: "2025",
  },
  {
    id: 4,
    title: "Next Generation Shopping",
    category: "E-commerce",
    slug: "e-commerce",
    industry: "Retail",
    description: "A premium online shopping experience with intuitive navigation and streamlined checkout.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000",
    year: "2024",
  },
  {
    id: 5,
    title: "Digital Banking Application",
    category: "Mobile Applications",
    slug: "mobile-applications",
    industry: "Finance",
    description: "A user-friendly mobile banking application with secure digital financial services.",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1000",
    year: "2025",
  },
  {
    id: 6,
    title: "Cloud Infrastructure Platform",
    category: "Cloud Solutions",
    slug: "cloud-solutions",
    industry: "Cloud Technology",
    description: "A scalable cloud infrastructure solution built for modern business operations.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000",
    year: "2024",
  },
];

export default function Portfolio() {
  const { category } = useParams();

  const selectedCategory = category || "all";

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter(
          (project) => project.slug === selectedCategory
        );

  return (
    <main className="portfolio-page">

      {/* CATEGORY NAVIGATION - TOP SECTION */}
      <section className="pf-category-section">
        <div className="pf-category-shell">

          <div className="pf-category-label">
            <span className="pf-category-dot"></span>
            Our Work
          </div>

          <div className="pf-category-cloud">
            {categories.map((item) => {
              const isActive = selectedCategory === item.slug;

              return (
                <Link
                  key={item.slug}
                  to={
                    item.slug === "all"
                      ? "/portfolio"
                      : `/portfolio/${item.slug}`
                  }
                  className={`pf-category-link ${
                    isActive ? "active" : ""
                  }`}
                >
                  <span>{item.name}</span>
                  <sup>{item.count}</sup>
                </Link>
              );
            })}
          </div>

        </div>
      </section>

      {/* PORTFOLIO INTRO */}
      <section className="pf-hero">
        <div className="pf-shell">

          <div className="pf-hero-top">
            <span className="pf-eyebrow">
              <span></span>
              Our Portfolio
            </span>

            <span className="pf-hero-index">
              SELECTED DIGITAL WORK — 2024 / 2025
            </span>
          </div>

          <h1 className="pf-hero-title">
            Turning bold ideas
            <br />
            into meaningful
            <br />
            digital experiences<span>.</span>
          </h1>

          <div className="pf-hero-bottom">
            <p>
              Explore a selection of digital products and
              technology solutions that reflect our approach
              to thoughtful design and reliable engineering.
            </p>
          </div>

        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="pf-work" id="projects">

        <div className="pf-shell">

          <div className="pf-work-heading">
            <div>
              <span className="pf-eyebrow">
                <span></span>
                {selectedCategory === "all"
                  ? "Selected Projects"
                  : categories.find(
                      (item) => item.slug === selectedCategory
                    )?.name}
              </span>

              <h2>Explore our projects.</h2>

              <p>
                A look at the platforms, applications, and
                cloud solutions in our portfolio.
              </p>
            </div>

            <div className="pf-project-count">
              <strong>
                {String(filteredProjects.length).padStart(2, "0")}
              </strong>
              <span>Projects</span>
            </div>
          </div>

          <div className="pf-project-grid">

            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (

                <article className="pf-project-card" key={project.id}>

                  <Link
                    to={`/work/${project.id}`}
                    className="pf-project-image"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                    />

                    <span className="pf-project-arrow">
                      <ArrowUpRight size={23} />
                    </span>

                    <span className="pf-project-number">
                      {String(project.id).padStart(2, "0")}
                    </span>
                  </Link>

                  <div className="pf-project-content">

                    <div className="pf-project-meta">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>

                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <div className="pf-project-footer">
                      <span>{project.industry}</span>

                      <Link to={`/work/${project.id}`}>
                        View Project <ArrowUpRight size={16} />
                      </Link>
                    </div>

                  </div>

                </article>

              ))
            ) : (
              <div className="pf-empty">
                <Search size={30} />
                <h3>No projects found</h3>
                <p>Explore all our projects instead.</p>
                <Link to="/portfolio">View all projects</Link>
              </div>
            )}

          </div>

        </div>
      </section>

    </main>
  );
}
