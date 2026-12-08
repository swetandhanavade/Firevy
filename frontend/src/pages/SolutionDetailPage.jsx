
import React from "react";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Target,
  Layers3,
  Code2,
  Lightbulb,
  ChevronDown
} from "lucide-react";

import { solutions } from "../data/solutions";
import "../styles/SolutionDetailPage.css";

export default function SolutionDetailPage() {
  const { slug } = useParams();
  const solution = solutions.find((item) => item.slug === slug);

  if (!solution) {
    return (
      <main className="solution-not-found">
        <span>404 — SOLUTION NOT FOUND</span>
        <h1>Let's find the right solution.</h1>
        <p>The solution you're looking for may have moved or is unavailable.</p>
        <Link to="/contact" className="solution-primary-btn">
          Contact Firevy <ArrowUpRight size={18} />
        </Link>
        <Link to="/solutions" className="solution-back-link">
          <ArrowLeft size={17} /> Explore solutions
        </Link>
      </main>
    );
  }

  const relatedSolutions = solutions
    .filter((item) => item.slug !== solution.slug)
    .slice(0, 3);

  return (
    <main className="solution-detail-page">
      <section className="solution-hero">
        <div className="solution-hero-glow" />

        <div className="solution-container">
          <Link to="/solutions" className="solution-back-link">
            <ArrowLeft size={16} /> All solutions
          </Link>

          <div className="solution-hero-grid">
            <div className="solution-hero-copy">
              <span className="solution-eyebrow">
                <Sparkles size={15} />
                {solution.category} · SOLUTION {solution.number}
              </span>

              <h1>{solution.title}</h1>
              <h2>{solution.subtitle}</h2>
              <p>{solution.description}</p>

              <div className="solution-hero-actions">
                <Link to="/contact" className="solution-primary-btn">
                  Start your project <ArrowUpRight size={18} />
                </Link>
                <a href="#solution-overview" className="solution-text-btn">
                  Explore solution <ArrowRight size={17} />
                </a>
              </div>

              <div className="solution-trust-line">
                <span><CheckCircle2 size={15} /> Custom-built experiences</span>
                <span><CheckCircle2 size={15} /> Scalable technology</span>
              </div>
            </div>

            <div className="solution-hero-image-wrap">
              <div className="solution-image-frame">
                <img
                  src={solution.image}
                  alt={solution.title}
                  className="solution-hero-image"
                />
              </div>
              <div className="solution-image-label">
                <span className="solution-image-icon"><Layers3 size={19} /></span>
                <span>
                  <strong>Built around your vision</strong>
                  <small>Strategy · Design · Development</small>
                </span>
              </div>
              <div className="solution-image-orbit solution-orbit-one" />
              <div className="solution-image-orbit solution-orbit-two" />
            </div>
          </div>
        </div>
      </section>

      <section className="solution-overview section-padding" id="solution-overview">
        <div className="solution-container solution-overview-grid">
          <div>
            <span className="solution-section-label">01 / OVERVIEW</span>
            <h2>Ideas into <span>digital experiences.</span></h2>
          </div>
          <div className="solution-overview-content">
            <p>{solution.overview}</p>
            <Link to="/contact" className="solution-inline-link">
              Discuss your idea <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="solution-features section-padding">
        <div className="solution-container">
          <div className="solution-section-heading">
            <span className="solution-section-label">02 / WHAT WE BUILD</span>
            <h2>Powerful features.<br /><span>Purposeful experiences.</span></h2>
            <p>Every feature is planned around your users, business goals and the way your organisation works.</p>
          </div>

          <div className="solution-feature-grid">
            {solution.features.map((feature, index) => (
              <article className="solution-feature-card" key={feature}>
                <span className="solution-feature-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="solution-feature-icon"><CheckCircle2 size={21} /></span>
                <h3>{feature}</h3>
                <p>Designed to make your {solution.category.toLowerCase()} solution more connected, accessible and effective.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="solution-benefits section-padding">
        <div className="solution-container solution-benefits-grid">
          <div className="solution-benefits-visual">
            <div className="solution-benefits-orb">
              <Target size={66} strokeWidth={1.2} />
              <span>YOUR<br />VISION</span>
            </div>
            <div className="solution-benefits-caption">
              <Sparkles size={17} /> Technology with purpose
            </div>
          </div>

          <div className="solution-benefits-content">
            <span className="solution-section-label">03 / BUSINESS BENEFITS</span>
            <h2>Technology that moves your business <span>forward.</span></h2>
            <p>Build a solution that supports your operations and creates better experiences for the people who use it.</p>

            <div className="solution-benefit-list">
              {solution.benefits.map((benefit) => (
                <div key={benefit}>
                  <CheckCircle2 size={19} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="solution-process section-padding">
        <div className="solution-container">
          <div className="solution-section-heading">
            <span className="solution-section-label">04 / OUR APPROACH</span>
            <h2>From first idea to <span>launch.</span></h2>
            <p>A clear, collaborative process helps turn your requirements into a working digital product.</p>
          </div>

          <div className="solution-process-grid">
            {solution.process.map((step, index) => (
              <article className="solution-process-card" key={step}>
                <span className="solution-process-number">0{index + 1}</span>
                <div className="solution-process-line" />
                <h3>{step}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="solution-tech section-padding">
        <div className="solution-container solution-tech-inner">
          <div>
            <span className="solution-section-label">05 / TECHNOLOGY</span>
            <h2>Powered by the <span>right technology.</span></h2>
            <p>We select technologies according to your product requirements, integrations and future growth plans.</p>
          </div>
          <div className="solution-tech-list">
            {solution.technologies.map((technology) => (
              <span key={technology}><Code2 size={16} /> {technology}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="solution-faq section-padding">
        <div className="solution-container solution-faq-grid">
          <div className="solution-faq-heading">
            <span className="solution-section-label">06 / FAQs</span>
            <h2>Questions worth <span>asking.</span></h2>
            <p>Some useful answers to help you plan your next digital project.</p>
          </div>

          <div className="solution-faq-list">
            {solution.faqs.map((faq, index) => (
              <details className="solution-faq-item" key={faq.question} open={index === 0}>
                <summary>
                  {faq.question}
                  <ChevronDown size={19} />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="solution-related section-padding">
        <div className="solution-container">
          <div className="solution-related-heading">
            <div>
              <span className="solution-section-label">07 / EXPLORE MORE</span>
              <h2>More ways to <span>build what's next.</span></h2>
            </div>
            <Link to="/solutions" className="solution-inline-link">
              All solutions <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="solution-related-grid">
            {relatedSolutions.map((item) => (
              <Link
                to={`/solutions/${item.slug}`}
                className="solution-related-card"
                key={item.slug}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div>
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                  <ArrowUpRight size={19} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="solution-final-cta">
        <div className="solution-container solution-final-cta-inner">
          <span className="solution-section-label">HAVE AN AMBITIOUS IDEA?</span>
          <h2>Let's build something<br /><span>remarkable together.</span></h2>
          <p>Tell us what you're imagining. We'll help you explore the right digital solution.</p>
          <Link to="/contact" className="solution-primary-btn">
            Let's talk about your project <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
