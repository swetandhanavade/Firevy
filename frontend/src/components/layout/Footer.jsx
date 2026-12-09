
import React from "react";
import { Link } from "react-router";
import {
  Linkedin,
  Instagram,
  Github,
  MoveUpRight,
  Phone,
  Mail,
  MapPin,
  ArrowUp,
} from "lucide-react";

import Logo from "../common/Logo";
import { services } from "../../data/services";
import { navLinks } from "../../data/navigation";

import "../../styles/Footer.css";

export default function Footer({ theme }) {
  const currentYear = new Date().getFullYear();

  const learnLinks = [
    { label: "About Firevy", to: "/about" },
    { label: "Our process", to: "/process" },
    { label: "FAQs", to: "/faqs" },
    { label: "Blog", to: "/blog" },
  ];

  const exploreLinks = navLinks.map(({ label, to }) => ({
    label: label === "Work" ? "Our work" : label,
    to,
  }));

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer" id="top">

      {/* SOCIAL RAIL */}
      <div className="footer-social-rail">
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

      <div className="container footer-container">

        {/* TOP FOOTER */}
        <div className="footer-main">

          {/* PROJECT CTA */}
          <div className="footer-project">

            <div className="footer-logo">
              <Logo theme="dark" />
            </div>

            <h2>
              Do you like
              <br />
              what you see?
            </h2>

            <div className="footer-project-bottom">
              <Link to="/contact" className="footer-project-button">
                Start a project
                <span>
                  <MoveUpRight size={18} />
                </span>
              </Link>

              <p>
                Let's create something
                <br />
                meaningful together.
              </p>
            </div>

          </div>

          {/* LEARN */}
          <div className="footer-link-column">
            <span className="footer-column-heading">
              Learn
            </span>

            {learnLinks.map((item) => (
              <Link key={item.label} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>

          {/* EXPLORE */}
          <div className="footer-link-column">
            <span className="footer-column-heading">
              Explore
            </span>

            {exploreLinks.map((item) => (
              <Link key={item.label} to={item.to}>
                {item.label}
              </Link>
            ))}

            <Link to="/services">Services</Link>
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <span className="footer-column-heading">
              Get in touch
            </span>

            <a href="tel:+919876543210" className="footer-contact-item">
              <Phone size={15} />
              <span>+91 98765 43210</span>
            </a>

            <a
              href="mailto:hello@firevy.com"
              className="footer-contact-item"
            >
              <Mail size={15} />
              <span>hello@firevy.com</span>
            </a>

            <div className="footer-address">
              <MapPin size={16} />

              <p>
                Firevy
                <br />
                Surat, Gujarat
                <br />
                India
              </p>
            </div>

            <Link to="/contact" className="footer-contact-link">
              Let's talk about your project
              <MoveUpRight size={15} />
            </Link>
          </div>

        </div>

        {/* HUGE FOOTER TEXT */}
        <div className="footer-big-text">
          Crafting digital experiences
        </div>

        {/* BOTTOM FOOTER */}
        <div className="footer-bottom">

          <div className="footer-bottom-left">
            <strong>Firevy.</strong>
            <span>© {currentYear} Firevy</span>
            <span className="footer-separator">|</span>
            <span>Thoughtful technology. Meaningful progress.</span>
          </div>

          <div className="footer-bottom-right">
            <span>Digital experiences, built with purpose.</span>

            <button
              type="button"
              className="footer-back-top"
              onClick={scrollToTop}
            >
              Back to top
              <ArrowUp size={15} />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
