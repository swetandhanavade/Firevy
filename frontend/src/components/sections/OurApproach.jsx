import React, { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { motion } from "framer-motion";
import SectionHead from "../common/SectionHead";
import { approachSteps } from "../../data/aboutData";

/**
 * Section 3: Interactive editorial 5-stage approach layout.
 */
export default function OurApproach() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="section about-approach-section" id="our-approach">
      <div className="container about-approach-grid">
        <div className="about-approach-intro">
          <SectionHead
            eyebrow="OUR APPROACH"
            title={
              <>
                A clear path from
                <br />
                <span>idea to impact.</span>
              </>
            }
            desc="A collaborative process that keeps the important things in focus—combining strategy, design, and dependable engineering."
          />

          <div className="approach-summary-note">
            <span>HOW WE PARTNER</span>
            <p>
              Every engagement follows five focused stages designed to remove
              guesswork and keep teams aligned at every step.
            </p>
            <Link className="text-link" to="/contact">
              Discuss your project <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="about-approach-list" role="list">
          {approachSteps.map((step, index) => {
            const isOpen = activeIndex === index;
            return (
              <motion.div
                key={step.number}
                role="listitem"
                className={`approach-row ${isOpen ? "is-active" : ""}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
              >
                <button
                  type="button"
                  className="approach-row-trigger"
                  onClick={() => setActiveIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span className="approach-row-num">{step.number}</span>
                  <div className="approach-row-heading">
                    <h3>{step.title}</h3>
                    <p>{step.summary}</p>
                  </div>
                  <span className="approach-row-toggle" aria-hidden="true">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                <div className="approach-row-panel">
                  <div className="approach-row-panel-inner">
                    <p>{step.detail}</p>
                    <span className="approach-focus-tag">{step.focus}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
