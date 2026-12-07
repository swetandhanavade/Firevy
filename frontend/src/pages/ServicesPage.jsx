import React from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Services from "../components/sections/Services";
import SectionHead from "../components/common/SectionHead";
import { services } from "../data/services";

/**
 * Dedicated services page supporting overview (/services) and individual service detail (/services/:slug).
 */
export default function ServicesPage() {
  const { slug } = useParams();

  if (!slug) {
    return <Services />;
  }

  const selected = services.find((item) => item.slug === slug);

  if (!selected) {
    return <Services />;
  }

  const Icon = selected.icon;

  return (
    <section className="section services-section">
      <div className="container">
        <Link className="text-link" to="/services" style={{ marginBottom: 28 }}>
          <ArrowLeft size={16} /> All services
        </Link>

        <div className="about-grid" style={{ alignItems: "start" }}>
          <div>
            <SectionHead
              eyebrow={`SERVICE ${selected.n}`}
              title={selected.title}
              desc={selected.desc}
            />
            <div className="tag-list" style={{ marginTop: 24 }}>
              {selected.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="hero-actions" style={{ marginTop: 32 }}>
              <Link className="btn btn-primary" to="/contact">
                Discuss {selected.title} <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          <div className="service-card">
            <div className="service-top">
              <span className="service-icon">
                <Icon size={22} />
              </span>
              <span className="service-number">{selected.n}</span>
            </div>
            <h3>What we deliver</h3>
            <div style={{ display: "grid", gap: 14, marginTop: 18 }}>
              {selected.highlights.map((point) => (
                <div
                  key={point}
                  style={{ display: "flex", alignItems: "flex-start", gap: 10 }}
                >
                  <span
                    className="service-icon"
                    style={{ width: 24, height: 24, flexShrink: 0 }}
                  >
                    <Check size={14} />
                  </span>
                  <p style={{ margin: 0 }}>{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
