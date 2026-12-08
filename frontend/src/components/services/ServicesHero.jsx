import React from "react";
import { servicesPageHero } from "../../data/servicesPage";

/**
 * Services page hero: small label, oversized headline with a deliberate
 * indent, and a right-aligned lead paragraph — mirroring the reference layout.
 */
export default function ServicesHero() {
  return (
    <section className="sp-hero">
      <div className="sp-shell">
        <div className="sp-hero-label">
          <span className="sp-dot" aria-hidden="true" />
          {servicesPageHero.label}
        </div>

        <h1 className="sp-hero-title">
          {servicesPageHero.titleLines.map((line, index) => (
            <span key={line}>
              {line}
              {index < servicesPageHero.titleLines.length - 1 && <br />}
            </span>
          ))}
        </h1>

        <div className="sp-hero-lead-row">
          <p className="sp-hero-lead">{servicesPageHero.lead}</p>
        </div>
      </div>
    </section>
  );
}
