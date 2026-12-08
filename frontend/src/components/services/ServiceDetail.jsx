import React, { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import { expertiseGroups } from "../../data/servicesPage";

/**
 * Cohesive UI-matched editorial preview card rendered in Firevy's palette
 * (#f4f4f1, #315cff, hairline grid) instead of mismatched stock photos.
 */
function ServiceVisualFrame({ service }) {
  const deliverables = service.deliverables?.slice(0, 3) || [];
  const tools = service.tools?.slice(0, 4) || service.tags?.slice(0, 4) || [];

  return (
    <div className="sp-ui-frame" aria-hidden="true">
      <div className="sp-ui-frame-grid" />

      <div className="sp-ui-frame-top">
        <span className="sp-ui-chip">
          <i />
          {service.group} · Firevy.Co
        </span>
        {service.timeline && (
          <span className="sp-ui-timeline">{service.timeline}</span>
        )}
      </div>

      <div className="sp-ui-window">
        <div className="sp-ui-window-bar">
          <span className="sp-ui-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="sp-ui-window-title">{service.title}</span>
        </div>

        <div className="sp-ui-window-body">
          <div className="sp-ui-bars">
            {deliverables.map((item, idx) => (
              <div className="sp-ui-bar-row" key={item.title}>
                <span>{String(idx + 1).padStart(2, "0")}</span>
                <b>{item.title}</b>
                <i style={{ width: `${88 - idx * 14}%` }} />
              </div>
            ))}
          </div>

          <div className="sp-ui-stack-row">
            {tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="sp-ui-frame-bottom">
        <span>{service.engagement || "Tailored Delivery"}</span>
        <strong>ISO 27001:2013</strong>
      </div>
    </div>
  );
}

/**
 * Rich detail page view (/services/:slug) for every service route in the
 * navbar dropdown and expertise matrix, styled natively in Firevy's editorial UI.
 */
export default function ServiceDetail({ service }) {
  const [openFaq, setOpenFaq] = useState(0);

  const parentGroup = expertiseGroups.find((g) => g.id === service.groupId);
  const relatedServices = parentGroup
    ? parentGroup.items.filter((item) => item.slug !== service.slug)
    : [];

  return (
    <div className="services-page">
      {/* Detail Hero Split */}
      <section className="sp-detail-hero">
        <div className="sp-shell">
          <Link className="sp-back" to="/services">
            <ArrowLeft size={15} /> All services
          </Link>

          <div className="sp-detail-hero-grid">
            <div className="sp-detail-copy">
              <div className="sp-hero-label">
                <span className="sp-dot" aria-hidden="true" />
                {service.group}
              </div>

              <h1 className="sp-hero-title sp-detail-title">
                {service.title}
              </h1>

              <p className="sp-detail-lead">{service.desc}</p>

              <div className="sp-detail-meta-pills">
                {service.timeline && <span>Timeline: {service.timeline}</span>}
                {service.engagement && <span>{service.engagement}</span>}
                <span>ISO 27001:2013 Aligned</span>
              </div>

              <div className="sp-detail-actions">
                <Link className="sp-cta-btn" to="/contact">
                  Discuss this service
                  <span className="sp-cta-icon" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
                <Link className="sp-text-link" to="/portfolio">
                  Explore case studies <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            <ServiceVisualFrame service={service} />
          </div>
        </div>
      </section>

      {/* What You Get — Deliverables */}
      {service.deliverables?.length > 0 && (
        <section className="sp-detail-band">
          <div className="sp-shell">
            <div className="sp-rule" aria-hidden="true" />

            <div className="sp-section-split">
              <div>
                <div className="sp-hero-label">
                  <span className="sp-dot" aria-hidden="true" />
                  What&apos;s included
                </div>
                <h2 className="sp-section-heading">
                  Key deliverables built for real-world use.
                </h2>
              </div>
              <p className="sp-section-copy">
                Every {service.title.toLowerCase()} engagement is structured
                around clear artefacts, transparent reviews, and production
                readiness.
              </p>
            </div>

            <div className="sp-deliverables-grid">
              {service.deliverables.map((item, idx) => (
                <article className="sp-process-card" key={item.title}>
                  <div className="sp-process-top">
                    <span className="sp-process-num">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Core Focus & Capabilities Stack (clean editorial 2-column, no cluttered stock photo) */}
      <section className="sp-detail-band">
        <div className="sp-shell">
          <div className="sp-rule" aria-hidden="true" />

          <div className="sp-outcomes-grid">
            <div>
              <div className="sp-hero-label">
                <span className="sp-dot" aria-hidden="true" />
                Core focus
              </div>
              <h2 className="sp-section-heading">
                How {service.title} moves your product forward.
              </h2>

              <div className="sp-tools-block">
                <span className="sp-tools-label">Capabilities &amp; stack</span>
                <div className="sp-detail-tags" style={{ margin: 0 }}>
                  {[...(service.tools || []), ...(service.tags || [])]
                    .filter((v, i, arr) => arr.indexOf(v) === i)
                    .map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                </div>
              </div>
            </div>

            <ul className="sp-detail-points" style={{ marginTop: 0 }}>
              {service.highlights.map((point) => (
                <li key={point}>
                  <span className="sp-check" aria-hidden="true">
                    <Check size={13} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4-Step Execution Workflow */}
      {service.process?.length > 0 && (
        <section className="sp-detail-band sp-detail-surface">
          <div className="sp-shell">
            <div className="sp-hero-label">
              <span className="sp-dot" aria-hidden="true" />
              Execution workflow
            </div>
            <h2 className="sp-section-heading">
              How we deliver {service.title}.
            </h2>

            <div className="sp-process-grid" style={{ marginTop: 36 }}>
              {service.process.map((step) => (
                <article
                  className="sp-process-card sp-card-white"
                  key={step.step}
                >
                  <div className="sp-process-top">
                    <span className="sp-process-num">{step.step}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service FAQs */}
      {service.faqs?.length > 0 && (
        <section className="sp-faq-section">
          <div className="sp-shell">
            <div className="sp-faq-layout">
              <div>
                <div className="sp-hero-label">
                  <span className="sp-dot" aria-hidden="true" />
                  Questions
                </div>
                <h2 className="sp-section-heading">
                  Frequently asked about {service.title}.
                </h2>
              </div>

              <div className="sp-faq-list">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      className={`sp-faq-row ${isOpen ? "is-open" : ""}`}
                      key={faq.q}
                    >
                      <button
                        type="button"
                        className="sp-faq-trigger"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                      >
                        <span>{faq.q}</span>
                        <span className="sp-faq-icon" aria-hidden="true">
                          {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                        </span>
                      </button>
                      <div className="sp-faq-panel">
                        <div className="sp-faq-panel-inner">
                          <p>{faq.a}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Related Services (clean typographic cards without stock thumbnails) */}
      {relatedServices.length > 0 && (
        <section className="sp-detail-band">
          <div className="sp-shell">
            <div className="sp-rule" aria-hidden="true" />
            <div className="sp-work-head">
              <div>
                <div className="sp-hero-label">
                  <span className="sp-dot" aria-hidden="true" />
                  Related in {service.group}
                </div>
                <h2 className="sp-section-heading">Explore more capabilities.</h2>
              </div>
              <Link className="sp-text-link" to="/services">
                View all services <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="sp-related-grid">
              {relatedServices.map((rel, idx) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="sp-related-card"
                >
                  <div className="sp-related-body">
                    <div className="sp-process-top">
                      <span className="sp-process-num">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {rel.timeline && (
                        <span className="sp-process-time">{rel.timeline}</span>
                      )}
                    </div>
                    <h3>{rel.title}</h3>
                    <p>{rel.subtitle || rel.desc}</p>
                    <span className="sp-related-link">
                      Explore service <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sp-closing">
        <div className="sp-shell">
          <div className="sp-rule" aria-hidden="true" />
          <div className="sp-closing-inner">
            <div className="sp-closing-label">
              <span className="sp-dot" aria-hidden="true" />
              Ready to get started?
            </div>
            <h2 className="sp-closing-title">
              Let’s discuss
              <br />
              {service.title}
            </h2>
            <Link className="sp-cta-btn" to="/contact">
              Start a conversation
              <span className="sp-cta-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
