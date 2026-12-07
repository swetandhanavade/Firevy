import React from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Work from "../components/sections/Work";
import SectionHead from "../components/common/SectionHead";
import { projects } from "../data/projects";

/**
 * Dedicated portfolio page supporting all projects (/work) and focused category views (/work/:slug).
 */
export default function WorkPage() {
  const { slug } = useParams();

  if (!slug) {
    return <Work />;
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return <Work />;
  }

  return (
    <section className="section work-section">
      <div className="container">
        <Link className="text-link" to="/work" style={{ marginBottom: 28 }}>
          <ArrowLeft size={16} /> Back to all projects
        </Link>

        <SectionHead
          eyebrow={project.category.toUpperCase()}
          title={project.title}
          desc={project.description}
        />

        <div className="project-grid" style={{ gridTemplateColumns: "1fr", maxWidth: 680 }}>
          <article className={"project-card project-" + project.color}>
            <div className="project-art">
              <div className="art-window">
                <div className="window-bar">
                  <i />
                  <i />
                  <i />
                  <span>{project.client}</span>
                </div>
                <div className="art-content">
                  <div className="art-sidebar"></div>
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
            </div>
            <div className="project-info">
              <div>
                <span className="project-category">{project.client}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <Link className="btn btn-primary" to="/contact">
                Start similar project <ArrowUpRight size={17} />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
