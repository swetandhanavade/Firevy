import React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { heroPrinciples } from "../../data/aboutData";

/**
 * Section 1: Two-column editorial hero for the dedicated About Us page.
 */
export default function AboutHero() {
  return (
    <section className="about-page-hero" id="about-top">
      <div className="container about-hero-grid">
        <motion.div
          className="about-hero-visual"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="about-editorial-frame">
            <div className="about-frame-grid" aria-hidden="true" />
            <div className="about-frame-top">
              <span className="about-frame-code">FIREVY / STUDIO</span>
              <span className="about-frame-pill">PEOPLE-FIRST ENGINEERING</span>
            </div>

            <div className="about-frame-center">
              <div className="about-frame-type">
                Think
                <br />
                beyond<span>.</span>
              </div>
              <div className="about-frame-orbit" aria-hidden="true">
                <div />
                <div />
                <div />
              </div>
            </div>

            <div className="about-frame-bottom">
              <div>
                <small>APPROACH</small>
                <strong>Strategy, design &amp; engineering</strong>
              </div>
              <span className="about-frame-mark" aria-hidden="true">
                f<span>.</span>
              </span>
            </div>
          </div>

          <div className="about-hero-stamp" aria-hidden="true">
            <span>BUILT AROUND</span>
            <b>
              YOUR
              <br />
              VISION
            </b>
            <ArrowUpRight size={18} />
          </div>
        </motion.div>

        <motion.div
          className="about-hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow">
            <span className="eyebrow-line" />
            A LITTLE ABOUT US
          </div>

          <h1 className="about-hero-title">
            Technology should
            <br />
            <span>work for people.</span>
          </h1>

          <p className="about-hero-lead">
            At Firevy, we believe the best digital solutions start with
            understanding people and the problems they need to solve.
          </p>

          <p className="about-hero-body">
            We bring together creative thinking and dependable engineering to
            help businesses create better digital experiences. No unnecessary
            complexity. No technology for technology&apos;s sake. Just focused
            collaboration and work that makes a difference.
          </p>

          <div className="about-hero-cta-row">
            <a className="btn btn-primary" href="#our-approach">
              Get to know our approach <ArrowDownRight size={17} />
            </a>
          </div>

          <div className="about-hero-principles" aria-label="Core principles">
            {heroPrinciples.map((item) => (
              <div className="about-principle-item" key={item.number}>
                <span className="principle-num">{item.number}</span>
                <span className="principle-sep" aria-hidden="true">
                  –
                </span>
                <span className="principle-label">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
