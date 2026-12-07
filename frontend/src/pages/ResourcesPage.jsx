import React from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowUpRight, BookOpen, Compass, FileText, HelpCircle } from "lucide-react";
import SectionHead from "../components/common/SectionHead";

const resourceItems = [
  {
    slug: "insights",
    icon: Compass,
    n: "01",
    title: "Insights",
    desc: "Practical perspectives on product engineering, digital strategy, and scaling reliable platforms.",
    tags: ["Architecture", "Product thinking", "Delivery"],
    details:
      "We share lessons learned from helping teams simplify legacy workflows, prioritize high-impact product milestones, and ship dependable software.",
  },
  {
    slug: "blog",
    icon: FileText,
    n: "02",
    title: "Blog",
    desc: "Notes from our engineering and design teams on building clearer, faster user experiences.",
    tags: ["Frontend", "UX systems", "AI workflows"],
    details:
      "Read short articles on clean React architectures, pragmatic design systems, and thoughtful automation patterns for everyday business tools.",
  },
  {
    slug: "technology-guides",
    icon: BookOpen,
    n: "03",
    title: "Technology Guides",
    desc: "Clear playbooks to help teams choose the right stack, cloud setup, and automation approach.",
    tags: ["Cloud & DevOps", "Security", "Modernization"],
    details:
      "Compare architectural trade-offs, security checklists, and deployment workflows before committing engineering resources.",
  },
  {
    slug: "faqs",
    icon: HelpCircle,
    n: "04",
    title: "FAQs",
    desc: "Answers on timelines, collaboration models, project scoping, and ongoing product support.",
    tags: ["Engagement", "Timelines", "Support"],
    details:
      "Whether you are scoping an MVP or modernizing an existing platform, we work transparently in focused iterations with clear ownership.",
  },
];

/**
 * Dedicated resources page supporting overview (/resources) and topic routes (/resources/:slug).
 */
export default function ResourcesPage() {
  const { slug } = useParams();
  const activeItem = slug
    ? resourceItems.find((item) => item.slug === slug)
    : null;

  if (activeItem) {
    const Icon = activeItem.icon;
    return (
      <section className="section services-section">
        <div className="container">
          <Link className="text-link" to="/resources" style={{ marginBottom: 28 }}>
            <ArrowLeft size={16} /> All resources
          </Link>
          <SectionHead
            eyebrow={`RESOURCES / ${activeItem.title.toUpperCase()}`}
            title={activeItem.title}
            desc={activeItem.desc}
          />
          <div className="service-card" style={{ marginTop: 36, maxWidth: 720 }}>
            <div className="service-top">
              <span className="service-icon">
                <Icon size={22} />
              </span>
              <span className="service-number">{activeItem.n}</span>
            </div>
            <h3>Overview</h3>
            <p style={{ maxWidth: "100%" }}>{activeItem.details}</p>
            <div className="tag-list">
              {activeItem.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div style={{ marginTop: 24 }}>
              <Link className="btn btn-primary" to="/contact">
                Talk to our team <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section services-section" id="resources">
      <div className="container">
        <SectionHead
          eyebrow="RESOURCES"
          title={
            <>
              Ideas, guides and
              <br />
              <span>helpful clarity.</span>
            </>
          }
          desc="Explore our thinking on software engineering, product design, and practical technology decisions."
        />
        <div className="service-grid">
          {resourceItems.map(({ slug: itemSlug, icon: Icon, n, title, desc, tags }) => (
            <article className="service-card" key={n}>
              <div className="service-top">
                <span className="service-icon">
                  <Icon size={22} />
                </span>
                <span className="service-number">{n}</span>
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className="tag-list">
                {tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <Link
                className="card-arrow"
                to={`/resources/${itemSlug}`}
                aria-label={"Open " + title}
              >
                <ArrowUpRight size={19} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
