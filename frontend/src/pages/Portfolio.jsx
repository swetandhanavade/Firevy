import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { ArrowUpRight, ShieldCheck, Sparkles, X } from "lucide-react";
import { projects } from "../data/projects";
import "../styles/Portfolio.css";

/**
 * Stylized browser mockup preview shared across portfolio cards and modal.
 */
function ProjectWindowPreview({ project }) {
  return (
    <div className="art-window">
      <div className="window-bar">
        <i />
        <i />
        <i />
        <span>{project.client}</span>
      </div>
      <div className="art-content">
        <div className="art-sidebar" />
        <div className="art-main">
          <div className="art-label">{project.category}</div>
          <div className="art-title">{project.initials}</div>
          <div className="art-lines">
            <i />
            <i />
            <i />
          </div>
          <div className="art-blocks">
            <b />
            <b />
            <b />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Light-theme IT company portfolio page with category filtering and case study modal.
 */
export default function Portfolio() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category))],
    []
  );

  const categoryParam = searchParams.get("category");
  const activeCategory =
    categoryParam && categories.includes(categoryParam) ? categoryParam : "All";

  const handleCategoryChange = (category) => {
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <div className="portfolio-page">
      {/* Hero */}
      <section className="portfolio-hero">
        <div className="container">
          <div className="portfolio-eyebrow">
            <span />
            IT SOLUTIONS & CASE STUDIES
          </div>

          <h1>
            Engineering reliable
            <span> software for modern IT.</span>
          </h1>

          <p>
            From enterprise ERP modernization and cloud DevOps to custom web
            platforms, cybersecurity, and practical AI—explore how our IT
            engineering teams turn complex systems into dependable products.
          </p>

          <div className="portfolio-hero-bottom">
            <div className="portfolio-hero-stat">
              <strong>35+</strong>
              <span>Enterprise & SaaS systems delivered</span>
            </div>

            <div className="portfolio-hero-stat">
              <strong>99.95%</strong>
              <span>Production uptime SLA</span>
            </div>

            <div className="portfolio-hero-stat">
              <strong>{categories.length - 1}</strong>
              <span>Core IT engineering practices</span>
            </div>

            <div className="portfolio-hero-note">
              <ShieldCheck size={18} color="#1768d2" />
              <span>Security-first architecture & long-term support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Showcase */}
      <section className="portfolio-showcase">
        <div className="container">
          <div className="portfolio-heading">
            <div>
              <div className="portfolio-eyebrow">
                <span />
                IT PORTFOLIO
              </div>
              <h2>
                Software built for <span>scale, security & speed.</span>
              </h2>
              <p>
                Filter by capability to explore our enterprise software, cloud
                infrastructure, cybersecurity, and AI automation projects.
              </p>
            </div>

            <div className="portfolio-total">
              Showing <strong>{filteredProjects.length}</strong> of{" "}
              {projects.length} case studies
            </div>
          </div>

          {/* Category Filters */}
          <div
            className="portfolio-filter-list"
            role="tablist"
            aria-label="Filter IT projects by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          {filteredProjects.length > 0 ? (
            <div className="portfolio-grid">
              {filteredProjects.map((project, index) => (
                <article className="portfolio-project-card" key={project.slug}>
                  <div
                    className={`portfolio-project-art project-${
                      project.color || "blue"
                    }`}
                  >
                    <ProjectWindowPreview project={project} />
                    <span className="portfolio-project-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="portfolio-project-info">
                    <div className="portfolio-project-info-top">
                      <span>{project.category}</span>
                      <span>
                        {project.industry} · {project.year}
                      </span>
                    </div>

                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    {project.metric && (
                      <div className="portfolio-card-metric">
                        <Sparkles size={13} />
                        <span>{project.metric}</span>
                      </div>
                    )}

                    {project.tech && (
                      <div className="portfolio-tech-row">
                        {project.tech.slice(0, 4).map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      className="portfolio-project-footer portfolio-project-footer-btn"
                      onClick={() => setSelectedProject(project)}
                    >
                      <span>View Case Study</span>
                      <span className="portfolio-project-arrow">
                        <ArrowUpRight size={17} />
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="portfolio-no-results">
              <h3>No projects found</h3>
              <p>Try selecting another IT capability category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="portfolio-bottom-cta">
        <div className="container portfolio-bottom-inner">
          <div>
            <div className="portfolio-eyebrow">
              <span />
              START A PROJECT
            </div>
            <h2>
              Need a reliable <span>IT engineering partner?</span>
            </h2>
            <p>
              Whether you are modernizing legacy infrastructure, launching a
              custom SaaS platform, or hardening enterprise security, our team is
              ready to help.
            </p>
          </div>

          <Link to="/contact" className="portfolio-contact-button">
            Discuss Your Project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="portfolio-modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div
            className="portfolio-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
          >
            <div
              className={`portfolio-project-art portfolio-modal-banner project-${
                selectedProject.color || "blue"
              }`}
            >
              <button
                type="button"
                className="portfolio-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
              >
                <X size={18} />
              </button>
              <ProjectWindowPreview project={selectedProject} />
            </div>

            <div className="portfolio-modal-body">
              <div className="portfolio-project-info-top">
                <span>{selectedProject.category}</span>
                <span>
                  {selectedProject.client} · {selectedProject.industry} ·{" "}
                  {selectedProject.year}
                </span>
              </div>

              <h2 id="portfolio-modal-title">{selectedProject.title}</h2>
              <p className="portfolio-modal-summary">
                {selectedProject.description}
              </p>

              {selectedProject.outcomes && (
                <div className="portfolio-modal-outcomes">
                  {selectedProject.outcomes.map((outcome) => (
                    <div key={outcome.label}>
                      <strong>{outcome.value}</strong>
                      <span>{outcome.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="portfolio-modal-columns">
                <div className="portfolio-modal-box">
                  <h4>The Challenge</h4>
                  <p>{selectedProject.challenge}</p>
                </div>
                <div className="portfolio-modal-box">
                  <h4>Our IT Solution</h4>
                  <p>{selectedProject.solution}</p>
                </div>
              </div>

              {selectedProject.deliverables && (
                <div className="portfolio-tech-row">
                  {selectedProject.deliverables.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              )}

              {selectedProject.tech && (
                <div className="portfolio-tech-row">
                  {selectedProject.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              )}

              <div className="portfolio-modal-actions">
                <Link
                  to="/contact"
                  className="portfolio-contact-button"
                  onClick={() => setSelectedProject(null)}
                >
                  Start a Similar Project
                  <ArrowUpRight size={17} />
                </Link>
                <button
                  type="button"
                  className="portfolio-modal-dismiss"
                  onClick={() => setSelectedProject(null)}
                >
                  Close preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
