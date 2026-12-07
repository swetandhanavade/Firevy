import React from "react";
import { Link } from "react-router";
import { Linkedin, Instagram, Github, MoveUpRight } from "lucide-react";
import Logo from "../common/Logo";
import { services } from "../../data/services";
import { navLinks } from "../../data/navigation";

/**
 * Site footer with brand links, capability shortcuts, and contact CTA.
 */
export default function Footer() {
  const footerNavLabels = {
    Services: "Services",
    Work: "Our work",
    About: "About Firevy",
    Process: "Our process",
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              Thoughtful technology.
              <br />
              Meaningful progress.
            </p>
            <div className="socials">
              <Link to="/contact" aria-label="LinkedIn">
                <Linkedin size={17} />
              </Link>
              <Link to="/contact" aria-label="Instagram">
                <Instagram size={17} />
              </Link>
              <Link to="/contact" aria-label="GitHub">
                <Github size={17} />
              </Link>
            </div>
          </div>

          <div className="footer-col">
            <b>EXPLORE</b>
            {navLinks.map(({ label, to }) => (
              <Link key={label} to={to}>
                {footerNavLabels[label] ?? label}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <b>CAPABILITIES</b>
            {services.slice(0, 4).map((service) => (
              <Link key={service.n} to="/services">
                {service.title}
              </Link>
            ))}
          </div>

          <div className="footer-cta">
            <span>HAVE A PROJECT IN MIND?</span>
            <h3>
              Let's build
              <br />
              what's next.
            </h3>
            <Link to="/contact">
              Start a conversation <MoveUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Firevy. All rights reserved.</span>
          <span>Made with purpose.</span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
