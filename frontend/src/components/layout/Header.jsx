
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Moon,
  Sun,
} from "lucide-react";

import { headerNavigation } from "../../data/navigation";
import Logo from "../common/Logo";
import "../../styles/Header.css";

export default function Header() {
  const [active, setActive] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [theme, setTheme] = useState(() => {
    try {
      return (
        localStorage.getItem("firevy-theme") ||
        document.documentElement.dataset.theme ||
        "light"
      );
    } catch {
      return document.documentElement.dataset.theme || "light";
    }
  });

  const { pathname } = useLocation();

  // Apply theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    try {
      localStorage.setItem("firevy-theme", theme);
    } catch {
      // Theme remains active for this page.
    }

    const themeColor = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (themeColor) {
      themeColor.setAttribute(
        "content",
        theme === "dark" ? "#111821" : "#ffffff"
      );
    }
  }, [theme]);

  // Header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setActive(null);
    setMobileOpen(false);
  }, [pathname]);

  const closeMenu = () => {
    setActive(null);
    setMobileOpen(false);
  };

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

  const isSectionActive = (basePath) =>
    pathname === basePath || pathname.startsWith(`${basePath}/`);

  return (
    <header className={`firevy-header ${scrolled ? "scrolled" : ""}`}>
      <div className="firevy-navbar">

        {/* LOGO */}
        <div className="firevy-brand" onClick={closeMenu}>
          <Logo />
        </div>

        {/* DESKTOP NAVIGATION */}
        <nav className="firevy-desktop-nav">
          {headerNavigation.map((item, index) => (
            <div
              className={`firevy-nav-item ${
                active === index ? "active" : ""
              }`}
              key={item.name}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
            >
              <Link
                to={item.basePath}
                className={`firevy-nav-link ${
                  isSectionActive(item.basePath) ||
                  (item.name === "Company" &&
                    pathname.startsWith("/company"))
                    ? "active"
                    : ""
                }`}
                onClick={closeMenu}
              >
                {item.name}
                <ChevronDown size={15} />
              </Link>

              <div className="firevy-dropdown">
                <div className="dropdown-intro">
                  <span>EXPLORE FIREVY</span>
                  <h3>{item.name}</h3>
                  <p>
                    Discover our ideas, capabilities and digital
                    experiences.
                  </p>
                </div>

                <div className="dropdown-items">
                  {item.items.map(([label, to], i) => (
                    <Link
                      to={to}
                      key={label}
                      style={{ "--i": i }}
                      onClick={closeMenu}
                    >
                      {label}
                      <ArrowUpRight size={16} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <Link
            to="/work"
            className={`firevy-nav-link direct-link ${
              isSectionActive("/work") ? "active" : ""
            }`}
            onClick={closeMenu}
          >
            Our Work
          </Link>

          <Link
            to="/about"
            className={`firevy-nav-link direct-link ${
              pathname === "/about" ? "active" : ""
            }`}
            onClick={closeMenu}
          >
            About Us
          </Link>
        </nav>

        {/* THEME TOGGLE */}
        <button
          type="button"
          className="firevy-theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${
            theme === "dark" ? "light" : "dark"
          } mode`}
          aria-pressed={theme === "dark"}
          title={`Switch to ${
            theme === "dark" ? "light" : "dark"
          } mode`}
        >
          {theme === "dark" ? (
            <Sun size={19} />
          ) : (
            <Moon size={19} />
          )}
        </button>

        {/* CONTACT BUTTON */}
        <Link
          to="/contact"
          className="firevy-contact-btn"
          onClick={closeMenu}
        >
          Contact <ArrowUpRight size={17} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="firevy-menu-btn"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`firevy-mobile-nav ${
          mobileOpen ? "show" : ""
        }`}
      >
        {headerNavigation.map((item, index) => (
          <div className="mobile-nav-group" key={item.name}>
            <button
              type="button"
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
              {item.items.map(([label, to]) => (
                <Link
                  to={to}
                  key={label}
                  onClick={closeMenu}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        ))}

        <Link
          to="/work"
          className="mobile-direct-link"
          onClick={closeMenu}
        >
          Our Work <ArrowUpRight size={17} />
        </Link>

        <Link
          to="/about"
          className="mobile-direct-link"
          onClick={closeMenu}
        >
          About Us <ArrowUpRight size={17} />
        </Link>

        <Link
          to="/contact"
          className="mobile-contact-btn"
          onClick={closeMenu}
        >
          Contact Us <ArrowUpRight size={18} />
        </Link>

        {/* MOBILE THEME TOGGLE */}
        <button
          type="button"
          className="firevy-theme-toggle"
          onClick={toggleTheme}
        >
          {theme === "dark" ? (
            <Sun size={19} />
          ) : (
            <Moon size={19} />
          )}
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </header>
  );
}
