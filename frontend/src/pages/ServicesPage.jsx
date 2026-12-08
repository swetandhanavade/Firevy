import React from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ServicesHero from "../components/services/ServicesHero";
import ServicesMarquee from "../components/services/ServicesMarquee";
import ServicesExpertise from "../components/services/ServicesExpertise";
import StudioSlider from "../components/services/StudioSlider";
import { expertiseIndex } from "../data/servicesPage";
import "../styles/ServicesPage.css";

/**
 * Dedicated services page (/services) in the Shape-inspired layout, plus a
 * focused detail view for each service (/services/:slug).
 */
export default function ServicesPage() {
  const { slug } = useParams();
  const service = slug ? expertiseIndex[slug] : null;

  if (slug && service) {
    return (
      <div className="services-page">
        <section className="sp-detail">
          <div className="sp-shell">
            <Link className="sp-back" to="/services">
              <ArrowLeft size={15} /> All services
            </Link>

            <div className="sp-hero-label">
              <span className="sp-dot" aria-hidden="true" />
              {service.group}
            </div>

            <h1 className="sp-hero-title sp-detail-title">{service.title}</h1>

            <div className="sp-hero-lead-row">
              <p className="sp-hero-lead">{service.desc}</p>
            </div>

            <Link className="sp-cta-btn" to="/contact">
              Discuss this service
              <span className="sp-cta-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="services-page">
      <ServicesHero />
      <ServicesMarquee />
      <ServicesExpertise />
      <StudioSlider />
    </div>
  );
}
