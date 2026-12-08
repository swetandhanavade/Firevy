import React from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

/**
 * Section 7: Closing call-to-action linking directly to the /contact route.
 */
export default function AboutCTA() {
  return (
    <section className="section about-cta-section" id="about-cta">
      <div className="container">
        <div className="about-cta-panel">
          <div className="about-cta-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              LET&apos;S COLLABORATE
            </div>
            <h2>
              Have an idea?
              <br />
              <span>Let&apos;s make it happen.</span>
            </h2>
            <p>Let&apos;s discuss your next digital project.</p>
          </div>

          <div className="about-cta-actions">
            <Link className="btn btn-primary" to="/contact">
              Start a project <ArrowUpRight size={18} />
            </Link>
            <Link className="text-link about-cta-secondary" to="/contact">
              Contact us <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
