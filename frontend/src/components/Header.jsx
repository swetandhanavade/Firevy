
import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight
} from "lucide-react";

import "../styles/Header.css";

const navigation = [
  {
    name: "Services",
    items: [
      ["Custom Software", "#services"],
      ["Web & Mobile Apps", "#services"],
      ["Cloud & DevOps", "#services"],
      ["AI & Automation", "#services"],
      ["Quality & Security", "#services"],
      ["Product Engineering", "#services"]
    ]
  },
  {
    name: "Portfolio",
    items: [
      ["All Projects", "#work"],
      ["Digital Platforms", "#work"],
      ["AI & Automation", "#work"],
      ["Case Studies", "#work"]
    ]
  },
  {
    name: "Resources",
    items: [
      ["Insights", "#resources"],
      ["Blog", "#resources"],
      ["Technology Guides", "#resources"],
      ["FAQs", "#resources"]
    ]
  },
  {
    name: "Company",
    items: [
      ["Our Story", "#about"],
      ["Our Team", "#about"],
      ["Careers", "#careers"],
      ["Testimonials", "#testimonials"]
    ]
  }
];

const Header = () => {
  const [active, setActive] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setActive(null);
    setMobileOpen(false);
  };

  return (
    <header className={`firevy-header ${scrolled ? "scrolled" : ""}`}>
      <div className="firevy-navbar">

        <a href="#home" className="firevy-logo" onClick={closeMenu}>
          firevy<span>.</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="firevy-desktop-nav">
          {navigation.map((item, index) => (
            <div
              className={`firevy-nav-item ${
                active === index ? "active" : ""
              }`}
              key={item.name}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
            >
              <button
                className="firevy-nav-link"
                onClick={() =>
                  setActive(active === index ? null : index)
                }
                aria-expanded={active === index}
              >
                {item.name}
                <ChevronDown size={15} />
              </button>

              <div className="firevy-dropdown">
                <div className="dropdown-intro">
                  <span>EXPLORE FIREVY</span>
                  <h3>{item.name}</h3>
                  <p>
                    Discover our ideas, capabilities and
                    digital experiences.
                  </p>
                </div>

                <div className="dropdown-items">
                  {item.items.map(([label, href], i) => (
                    <a
                      href={href}
                      key={label}
                      style={{ "--i": i }}
                      onClick={closeMenu}
                    >
                      {label}
                      <ArrowUpRight size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <a href="#work" className="firevy-nav-link direct-link">
            Our Work
          </a>

          <a href="#about" className="firevy-nav-link direct-link">
            About Us
          </a>
        </nav>

        {/* CONTACT BUTTON */}
        <a href="#contact" className="firevy-contact-btn">
          Contact <ArrowUpRight size={17} />
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          className="firevy-menu-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div className={`firevy-mobile-nav ${mobileOpen ? "show" : ""}`}>
        {navigation.map((item, index) => (
          <div className="mobile-nav-group" key={item.name}>
            <button
              className="mobile-nav-title"
              onClick={() =>
                setActive(active === index ? null : index)
              }
            >
              {item.name}

              <ChevronDown
                size={18}
                className={active === index ? "rotated" : ""}
              />
            </button>

            <div
              className={`mobile-submenu ${
                active === index ? "expanded" : ""
              }`}
            >
              {item.items.map(([label, href]) => (
                <a
                  href={href}
                  key={label}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        ))}

        <a
          href="#work"
          className="mobile-direct-link"
          onClick={closeMenu}
        >
          Our Work <ArrowUpRight size={17} />
        </a>

        <a
          href="#about"
          className="mobile-direct-link"
          onClick={closeMenu}
        >
          About Us <ArrowUpRight size={17} />
        </a>

        <a
          href="#contact"
          className="mobile-contact-btn"
          onClick={closeMenu}
        >
          Contact Us <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
};

export default Header;
