import React from "react";
import { Link } from "react-router";
import { ArrowUpRight, ArrowRight, Code2, Sparkles } from "lucide-react";

/**
 * Landing hero section with headline, primary CTAs, and orbital visual.
 */
export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid"></div>
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line"></span> DIGITAL ENGINEERING PARTNER
          </div>
          <h1>
            Build what's next.
            <br />
            <span>Make it matter.</span>
          </h1>
          <p className="hero-lead">
            We turn ambitious ideas into useful digital products, thoughtful
            software and technology that moves businesses forward.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/contact">
              Start a project <ArrowUpRight size={18} />
            </Link>
            <Link className="text-link" to="/work">
              Explore our work <ArrowRight size={17} />
            </Link>
          </div>
          <div className="hero-proof">
            <div className="proof-avatars">
              <span>F</span>
              <span>D</span>
              <span>+</span>
            </div>
            <div>
              <strong>People-first engineering</strong>
              <small>Thoughtful teams. Practical outcomes.</small>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>
          <div className="visual-core">
            <div className="core-symbol">
              f<span>.</span>
            </div>
            <div className="core-caption">Ideas into impact</div>
          </div>
          <div className="float-card card-top">
            <span className="float-icon">
              <Sparkles size={17} />
            </span>
            <div>
              <b>Think clearly</b>
              <small>Start with the why</small>
            </div>
          </div>
          <div className="float-card card-bottom">
            <span className="float-icon blue-icon">
              <Code2 size={17} />
            </span>
            <div>
              <b>Build confidently</b>
              <small>Designed for what's next</small>
            </div>
          </div>
          <div className="visual-tag tag-left">STRATEGY</div>
          <div className="visual-tag tag-right">ENGINEERING</div>
        </div>
      </div>

      <div className="container hero-bottom">
        <span>IDEAS</span>
        <i></i>
        <span>DESIGN</span>
        <i></i>
        <span>ENGINEERING</span>
        <i></i>
        <span>GROWTH</span>
      </div>
    </section>
  );
}
