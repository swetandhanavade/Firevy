import React from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { expertiseGroups, servicesPageCta } from "../../data/servicesPage";

/**
 * Shape-style services page body: for each capability group an oversized
 * group name, a short description and a numbered list of service rows.
 * Ends with the "Let's build what's next" closing block.
 */
export default function ServicesExpertise() {
  return (
    <div className="sp-expertise">
      {expertiseGroups.map((group) => (
        <section
          className="sp-group"
          id={group.id}
          key={group.id}
          aria-label={group.name}
        >
          <div className="sp-shell">
            <div className="sp-rule" aria-hidden="true" />

            <h2 className="sp-group-name">{group.name}</h2>

            <div className="sp-group-body">
              <h3 className="sp-group-desc">{group.desc}</h3>

              <ul className="sp-service-list">
                {group.items.map((item, index) => (
                  <li key={item.slug}>
                    <Link
                      className="sp-service-row"
                      to={`/services/${item.slug}`}
                    >
                      <span className="sp-service-row-left">
                        <span className="sp-service-num">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="sp-service-name">{item.title}</span>
                      </span>
                      <span className="sp-service-pill" aria-hidden="true">
                        <ArrowUpRight size={14} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section className="sp-closing">
        <div className="sp-shell">
          <div className="sp-rule" aria-hidden="true" />
          <div className="sp-closing-inner">
            <div className="sp-closing-label">
              <span className="sp-dot" aria-hidden="true" />
              {servicesPageCta.eyebrow}
            </div>
            <h2 className="sp-closing-title">
              {servicesPageCta.titleLines.map((line, index) => (
                <span key={line}>
                  {line}
                  {index < servicesPageCta.titleLines.length - 1 && <br />}
                </span>
              ))}
            </h2>
            <Link className="sp-cta-btn" to={servicesPageCta.action.to}>
              {servicesPageCta.action.label}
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
