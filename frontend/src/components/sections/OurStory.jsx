import React from "react";
import { motion } from "framer-motion";
import SectionHead from "../common/SectionHead";
import { storyContent } from "../../data/aboutData";

/**
 * Section 2: Editorial Our Story & Vision layout.
 */
export default function OurStory() {
  return (
    <section className="section about-story-section" id="our-story">
      <div className="container">
        <div className="about-story-layout">
          <motion.div
            className="about-story-content"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHead
              eyebrow={storyContent.eyebrow}
              title={
                <>
                  {storyContent.titleStart}
                  <br />
                  <span>{storyContent.titleAccent}</span>
                </>
              }
              desc={storyContent.lead}
            />

            <div className="about-story-prose">
              <p>{storyContent.paragraphs[0]}</p>
              <div className="about-placeholder-block">
                <span className="placeholder-badge">EDITABLE PLACEHOLDER</span>
                <p>{storyContent.paragraphs[1]}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-story-aside"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="story-visual-card">
              <div className="story-visual-canvas" aria-hidden="true">
                <div className="story-canvas-grid" />
                <div className="story-canvas-arch" />
                <div className="story-canvas-pillar">
                  <span>FIREVY</span>
                  <b>Thoughtful technology. Meaningful progress.</b>
                </div>
              </div>

              <div className="story-vision-box">
                <span className="story-vision-label">
                  {storyContent.visionHeading}
                </span>
                <p>{storyContent.visionText}</p>
              </div>

              <dl className="story-meta-list">
                {storyContent.notes.map((note) => (
                  <div className="story-meta-row" key={note.label}>
                    <dt>{note.label}</dt>
                    <dd>{note.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
