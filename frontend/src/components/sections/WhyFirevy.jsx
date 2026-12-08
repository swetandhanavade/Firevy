import React from "react";
import { motion } from "framer-motion";
import SectionHead from "../common/SectionHead";
import { whyChooseItems } from "../../data/aboutData";

/**
 * Section 5: Why Choose Firevy editorial matrix.
 */
export default function WhyFirevy() {
  return (
    <section className="section about-why-section" id="why-firevy">
      <div className="container about-why-grid">
        <div className="about-why-lead">
          <SectionHead
            eyebrow="WHY CHOOSE FIREVY"
            title={
              <>
                Built on clarity,
                <br />
                <span>craft, and trust.</span>
              </>
            }
            desc="We focus on what actually helps teams ship better digital products—creative thinking, dependable engineering, and honest collaboration."
          />

          <div className="why-positioning-bar">
            <span>OUR COMMITMENT</span>
            <p>
              No unnecessary complexity. No technology for technology&apos;s
              sake. Just focused collaboration and work that makes a difference.
            </p>
          </div>
        </div>

        <div className="about-why-matrix">
          {whyChooseItems.map((item, index) => (
            <motion.article
              key={item.number}
              className="why-pillar"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <span className="why-pillar-num">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
