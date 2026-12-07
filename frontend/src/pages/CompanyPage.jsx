import React from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowUpRight, Users, Briefcase, MessageSquareQuote } from "lucide-react";
import SectionHead from "../components/common/SectionHead";

const companyPages = {
  team: {
    eyebrow: "OUR TEAM",
    title: "Engineers, designers and product thinkers.",
    desc: "A focused team that cares deeply about craft, clarity, and real-world outcomes.",
    icon: Users,
    cards: [
      {
        n: "01",
        title: "Product Engineering",
        desc: "Senior full-stack and frontend engineers who build clean, dependable software.",
        tags: ["React", "Node.js", "APIs"],
      },
      {
        n: "02",
        title: "Design & UX",
        desc: "Human-centered designers turning complex workflows into intuitive interfaces.",
        tags: ["Design systems", "Prototyping", "UX"],
      },
      {
        n: "03",
        title: "Cloud & AI",
        desc: "Infrastructure and automation specialists focused on security and scale.",
        tags: ["Cloud", "DevOps", "AI"],
      },
    ],
  },
  careers: {
    eyebrow: "CAREERS",
    title: "Build meaningful products with us.",
    desc: "We collaborate across locations and time zones with people who value ownership and curiosity.",
    icon: Briefcase,
    cards: [
      {
        n: "01",
        title: "Frontend Engineer",
        desc: "Craft accessible, responsive React interfaces and modular component systems.",
        tags: ["Remote", "Full-time", "React"],
      },
      {
        n: "02",
        title: "Backend Engineer",
        desc: "Design reliable APIs, data pipelines, and resilient cloud integrations.",
        tags: ["Remote", "Full-time", "Node.js"],
      },
      {
        n: "03",
        title: "Product Designer",
        desc: "Shape end-to-end digital product journeys from discovery to polished UI.",
        tags: ["Remote", "Full-time", "UI/UX"],
      },
    ],
  },
  testimonials: {
    eyebrow: "TESTIMONIALS",
    title: "Trusted by teams who value clarity.",
    desc: "What partners appreciate most about collaborating with Firevy.",
    icon: MessageSquareQuote,
    cards: [
      {
        n: "01",
        title: "Clear communication",
        desc: "Every milestone, trade-off, and priority stayed transparent from kickoff to launch.",
        tags: ["Digital platform", "Product strategy"],
      },
      {
        n: "02",
        title: "Dependable execution",
        desc: "Thoughtful engineering that simplified our internal tools without unnecessary complexity.",
        tags: ["Web application", "Engineering"],
      },
      {
        n: "03",
        title: "Practical AI impact",
        desc: "Focused automation that saved hours of manual work across daily operations.",
        tags: ["AI & automation", "Workflows"],
      },
    ],
  },
};

/**
 * Dedicated company sub-pages (/company/team, /company/careers, /company/testimonials).
 */
export default function CompanyPage() {
  const { slug } = useParams();
  const data = companyPages[slug] ?? companyPages.team;
  const Icon = data.icon;

  return (
    <section className="section services-section">
      <div className="container">
        <Link className="text-link" to="/about" style={{ marginBottom: 28 }}>
          <ArrowLeft size={16} /> About Firevy
        </Link>
        <SectionHead eyebrow={data.eyebrow} title={data.title} desc={data.desc} />
        <div className="service-grid">
          {data.cards.map((card) => (
            <article className="service-card" key={card.n}>
              <div className="service-top">
                <span className="service-icon">
                  <Icon size={22} />
                </span>
                <span className="service-number">{card.n}</span>
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <div className="tag-list">
                {card.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <Link
                className="card-arrow"
                to="/contact"
                aria-label={"Connect about " + card.title}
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
