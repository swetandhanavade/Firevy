
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Moon,
  Sun,
  Sparkles,
} from "lucide-react";

import {
  headerNavigation,
  aboutNavigation,
} from "../../data/navigation";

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
      return "light";
    }
  });

  const { pathname } = useLocation();

  // THEME MANAGEMENT
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    try {
      localStorage.setItem("firevy-theme", theme);
    } catch {
      // Theme still works without local storage.
    }

    const themeColor = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (themeColor) {
      themeColor.setAttribute(
        "content",
        theme === "dark" ? "#101426" : "#ffffff"
      );
    }
  }, [theme]);

  // SCROLL POPUP NAVBAR
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // CLOSE MENU WHEN ROUTE CHANGES
  useEffect(() => {
    setActive(null);
    setMobileOpen(false);
  }, [pathname]);

  // PREVENT BACKGROUND SCROLL ON MOBILE
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMenu = () => {
    setActive(null);
    setMobileOpen(false);
  };

  const toggleTheme = () => {
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );
  };

  const toggleDropdown = (name) => {
    setActive((current) =>
      current === name ? null : name
    );
  };

  const isSectionActive = (basePath) => {
    if (!basePath) return false;

    return (
      pathname === basePath ||
      pathname.startsWith(`${basePath}/`)
    );
  };

  // DESKTOP DROPDOWN
  const renderDropdownPanel = (item) => (
    <div
      className={`firevy-dropdown ${
        item.alignRight ? "dropdown-align-right" : ""
      }`}
    >
      <div className="dropdown-intro">
        <div className="dropdown-label">
          <Sparkles size={13} />
          EXPLORE FIREVY
        </div>

        <h3>{item.name}</h3>

        <p>
          Discover our ideas, capabilities and digital
          experiences.
        </p>

        <Link to={item.basePath || "/"} onClick={closeMenu}>
          Explore section
          <ArrowUpRight size={15} />
        </Link>
      </div>

      <div className="dropdown-items">
        {(item.items || []).map(([label, to], index) => (
          <Link
            to={to}
            key={label}
            style={{ "--item-index": index }}
            onClick={closeMenu}
          >
            <span className="dropdown-item-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span>{label}</span>

            <ArrowUpRight size={15} />
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <header
        className={`firevy-header ${
          scrolled ? "scrolled" : ""
        } ${mobileOpen ? "menu-open" : ""}`}
      >
        <div className="firevy-navbar">
          {/* BRAND */}
          <Link
            to="/"
            className="firevy-brand"
            onClick={closeMenu}
            aria-label="Firevy home"
          >
            <Logo />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            className="firevy-desktop-nav"
            aria-label="Main navigation"
          >
            {(headerNavigation || []).map((item) => (
              <div
                className={`firevy-nav-item ${
                  active === item.name ? "active" : ""
                }`}
                key={item.name}
                onMouseEnter={() => setActive(item.name)}
                onMouseLeave={() => setActive(null)}
              >
                <div className="firevy-nav-trigger">
                  <Link
                    to={item.basePath}
                    className={`firevy-nav-link ${
                      isSectionActive(item.basePath)
                        ? "active"
                        : ""
                    }`}
                    onClick={closeMenu}
                  >
                    {item.name}
                  </Link>

                  <button
                    type="button"
                    className="firevy-nav-chevron"
                    onClick={() => toggleDropdown(item.name)}
                    aria-label={`Toggle ${item.name} menu`}
                    aria-expanded={active === item.name}
                  >
                    <ChevronDown size={14} />
                  </button>
                </div>

                {renderDropdownPanel(item)}
              </div>
            ))}

            {/* OUR WORK */}
            <Link
              to="/work"
              className={`firevy-nav-link direct-link ${
                isSectionActive("/work") ? "active" : ""
              }`}
              onClick={closeMenu}
            >
              Our Work
            </Link>

            {/* ABOUT */}
            <div
              className={`firevy-nav-item ${
                active === aboutNavigation.name ? "active" : ""
              }`}
              key="about-navigation"
              onMouseEnter={() =>
                setActive(aboutNavigation.name)
              }
              onMouseLeave={() => setActive(null)}
            >
              <div className="firevy-nav-trigger">
                <Link
                  to={aboutNavigation.basePath}
                  className={`firevy-nav-link ${
                    isSectionActive("/about") ? "active" : ""
                  }`}
                  onClick={closeMenu}
                >
                  {aboutNavigation.name}
                </Link>

                <button
                  type="button"
                  className="firevy-nav-chevron"
                  onClick={() =>
                    toggleDropdown(aboutNavigation.name)
                  }
                  aria-label="Toggle About menu"
                  aria-expanded={
                    active === aboutNavigation.name
                  }
                >
                  <ChevronDown size={14} />
                </button>
              </div>

              {renderDropdownPanel(aboutNavigation)}
            </div>
          </nav>

          {/* RIGHT ACTIONS */}
          <div className="firevy-header-actions">
            <button
              type="button"
              className="firevy-theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${
                theme === "dark" ? "light" : "dark"
              } mode`}
              aria-pressed={theme === "dark"}
            >
              {theme === "dark" ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>

            <Link
              to="/contact"
              className="firevy-contact-btn"
              onClick={closeMenu}
            >
              Let's Talk

              <span>
                <ArrowUpRight size={17} />
              </span>
            </Link>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              className="firevy-menu-btn"
              onClick={() =>
                setMobileOpen((open) => !open)
              }
              aria-label={
                mobileOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X size={23} />
              ) : (
                <Menu size={23} />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        <div
          className={`firevy-mobile-nav ${
            mobileOpen ? "show" : ""
          }`}
        >
          <div className="mobile-nav-inner">
            <div className="mobile-nav-caption">
              <span>MENU</span>
              <span>EXPLORE FIREVY</span>
            </div>

            {(headerNavigation || []).map((item, index) => (
              <div
                className="mobile-nav-group"
                key={item.name}
              >
                <button
                  type="button"
                  className="mobile-nav-title"
                  onClick={() => toggleDropdown(item.name)}
                  aria-expanded={active === item.name}
                >
                  <span className="mobile-nav-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span>{item.name}</span>

                  <ChevronDown
                    size={18}
                    className={
                      active === item.name ? "rotated" : ""
                    }
                  />
                </button>

                <div
                  className={`mobile-submenu ${
                    active === item.name ? "expanded" : ""
                  }`}
                >
                  {(item.items || []).map(([label, to]) => (
                    <Link
                      to={to}
                      key={label}
                      onClick={closeMenu}
                    >
                      {label}
                      <ArrowUpRight size={15} />
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            {/* OUR WORK */}
            <Link
              to="/work"
              className="mobile-direct-link"
              onClick={closeMenu}
            >
              <span className="mobile-nav-index">04</span>
              Our Work
              <ArrowUpRight size={18} />
            </Link>

            {/* ABOUT */}
            <div className="mobile-nav-group">
              <button
                type="button"
                className="mobile-nav-title"
                onClick={() =>
                  toggleDropdown(aboutNavigation.name)
                }
                aria-expanded={
                  active === aboutNavigation.name
                }
              >
                <span className="mobile-nav-index">05</span>

                <span>{aboutNavigation.name}</span>

                <ChevronDown
                  size={18}
                  className={
                    active === aboutNavigation.name
                      ? "rotated"
                      : ""
                  }
                />
              </button>

              <div
                className={`mobile-submenu ${
                  active === aboutNavigation.name
                    ? "expanded"
                    : ""
                }`}
              >
                {(aboutNavigation.items || []).map(
                  ([label, to]) => (
                    <Link
                      to={to}
                      key={label}
                      onClick={closeMenu}
                    >
                      {label}
                      <ArrowUpRight size={15} />
                    </Link>
                  )
                )}
              </div>
            </div>

            {/* MOBILE CONTACT */}
            <Link
              to="/contact"
              className="mobile-contact-btn"
              onClick={closeMenu}
            >
              Start a project
              <ArrowUpRight size={19} />
            </Link>

            {/* MOBILE THEME */}
            <button
              type="button"
              className="mobile-theme-button"
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}

              {theme === "dark"
                ? "Switch to Light Mode"
                : "Switch to Dark Mode"}
            </button>

            <div className="mobile-nav-footer">
              <span>
                CREATIVE THINKING. SMART TECHNOLOGY.
              </span>

              <span>© FIREVY</span>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE BACKDROP */}
      {mobileOpen && (
        <button
          type="button"
          className="firevy-mobile-backdrop"
          onClick={closeMenu}
          aria-label="Close navigation menu"
        />
      )}
    </>
  );
}
