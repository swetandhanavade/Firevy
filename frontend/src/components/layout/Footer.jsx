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
              <a href="#contact" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
              <a href="#contact" aria-label="Instagram">
                <Instagram size={17} />
              </a>
              <a href="#contact" aria-label="GitHub">
                <Github size={17} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <b>EXPLORE</b>
            {navLinks.map(({ label, href }) => (
              <a key={label} href={href}>
                {footerNavLabels[label] ?? label}
              </a>
            ))}
          </div>

          <div className="footer-col">
            <b>CAPABILITIES</b>
            {services.slice(0, 4).map((service) => (
              <a key={service.n} href="#services">
                {service.title}
              </a>
            ))}
          </div>

          <div className="footer-cta">
            <span>HAVE A PROJECT IN MIND?</span>
            <h3>
              Let's build
              <br />
              what's next.
            </h3>
            <a href="#contact">
              Start a conversation <MoveUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Firevy. All rights reserved.</span>
          <span>Made with purpose.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
