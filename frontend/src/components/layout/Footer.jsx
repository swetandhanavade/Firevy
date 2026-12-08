
import React from "react";
import { Link } from "react-router";
import {
  Linkedin,
  Instagram,
  Github,
  MoveUpRight,
  ArrowUp,
} from "lucide-react";

import Logo from "../common/Logo";
import { services } from "../../data/services";
import { navLinks } from "../../data/navigation";

export default function Footer({ theme }) {
  const footerNavLabels = {
    Services: "Services",
    Work: "Our work",
    About: "About Firevy",
    Process: "Our process",
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="top">
      <div className="container footer-container">
        <div className="footer-main">

          {/* BRAND */}
          <div className="footer-brand">
            <div className="footer-logo">
              <Logo theme={theme} />
            </div>

            <p>
              Thoughtful technology.
              <br />
              Meaningful progress.
            </p>

            <div className="socials">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={17} />
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={17} />
              </a>
            </div>
          </div>

          {/* EXPLORE */}
          <div className="footer-col">
            <b>EXPLORE</b>

            {navLinks.map(({ label, to }) => (
              <Link key={label} to={to}>
                {footerNavLabels[label] ?? label}
              </Link>
            ))}
            <Link to="/faqs">FAQs</Link>
          </div>

          {/* CAPABILITIES */}
          <div className="footer-col">
            <b>CAPABILITIES</b>

            {services.slice(0, 4).map((service) => (
              <Link key={service.n} to="/services">
                {service.title}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="footer-cta">
            <span className="footer-eyebrow">
              HAVE A PROJECT IN MIND?
            </span>

            <h3>
              Let's build
              <br />
              what's next.
            </h3>

            <Link to="/contact" className="footer-cta-link">
              Start a conversation
              <MoveUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <span>
            © {currentYear} Firevy. All rights reserved.
          </span>

          <span className="footer-made">
            Made with purpose.
          </span>

          <button
            type="button"
            className="footer-back-top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
          >
            Back to top
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
