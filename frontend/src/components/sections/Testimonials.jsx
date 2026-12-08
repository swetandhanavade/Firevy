import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion } from "framer-motion";
import SectionHead from "../common/SectionHead";
import { testimonials } from "../../data/aboutData";

/**
 * Section 6: Editorial client testimonials reader with prev/next navigation.
 */
export default function Testimonials() {
  const [active, setActive] = useState(0);
  const total = testimonials.length;
  const current = testimonials[active];

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  return (
    <section className="section about-testimonials-section" id="testimonials">
      <div className="container">
        <div className="testimonials-layout">
          <div className="testimonials-intro">
            <SectionHead
              eyebrow="TESTIMONIALS"
              title={
                <>
                  Words from the teams
                  <br />
                  <span>we partner with.</span>
                </>
              }
              desc="Client feedback focused on clear communication, dependable delivery, and real-world product outcomes."
            />

            {total > 1 && (
              <div
                className="testimonials-controls"
                aria-label="Testimonial navigation"
              >
                <button
                  type="button"
                  className="testimonial-nav-btn"
                  onClick={prev}
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="testimonial-counter">
                  0{active + 1} / 0{total}
                </span>
                <button
                  type="button"
                  className="testimonial-nav-btn"
                  onClick={next}
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>

          <motion.div
            key={current.id}
            className="testimonial-stage"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="testimonial-stage-top">
              <span className="testimonial-quote-icon" aria-hidden="true">
                <Quote size={20} />
              </span>
              {current.isPlaceholder && (
                <span className="placeholder-badge">
                  EDITABLE TESTIMONIAL PLACEHOLDER
                </span>
              )}
              <span className="testimonial-tag">{current.projectTag}</span>
            </div>

            <blockquote className="testimonial-quote">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="testimonial-author">
              <strong>{current.author}</strong>
              <span>{current.role}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
