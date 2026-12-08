import React, { useState, useEffect, useRef } from "react";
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
import gsap from "gsap";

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

<<<<<<< HEAD
  // THEME MANAGEMENT
=======
  const headerRef = useRef(null);
  const navbarRef = useRef(null);
  const logoRef = useRef(null);
  const navRef = useRef(null);
  const contactRef = useRef(null);

>>>>>>> 8a10073eda8cabc54efd9b2aea1a41a1a469bc25
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    try {
      localStorage.setItem("firevy-theme", theme);
    } catch {
      // Theme still works without local storage.
    }

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute(
        "content",
        theme === "dark" ? "#101426" : "#ffffff"
      );
    }
  }, [theme]);

<<<<<<< HEAD
  // SCROLL POPUP NAVBAR
=======
  // Animate the header when the page is scrolled.
>>>>>>> 8a10073eda8cabc54efd9b2aea1a41a1a469bc25
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timeline = gsap.timeline({
      defaults: {
        duration: reducedMotion ? 0 : 0.55,
        ease: "power3.out",
        overwrite: "auto",
      },
    });

    const expandedHeight =
      window.innerWidth <= 480 ? 70 : window.innerWidth <= 900 ? 76 : 88;
    const navbarPadding =
      window.innerWidth <= 900
        ? "0 5%"
        : window.innerWidth <= 1100
          ? "0 4%"
          : "0 6%";

    if (scrolled) {
      timeline
        .to(
          headerRef.current,
          {
            width: window.innerWidth <= 600 ? "92%" : "94%",
            top: 12,
            borderRadius: mobileOpen ? 24 : 999,
            backdropFilter: "blur(16px)",
            boxShadow: "0 10px 32px rgba(4, 15, 29, 0.18)",
          },
          0
        )
        .to(
          navbarRef.current,
          {
            minHeight: window.innerWidth <= 480 ? 62 : 66,
            padding: navbarPadding,
          },
          0
        )
        .to(logoRef.current, { scale: 0.9, transformOrigin: "left center" }, 0)
        .to(navRef.current, { y: -2, scale: 0.97, transformOrigin: "center" }, 0)
        .to(contactRef.current, { scale: 0.92, transformOrigin: "center" }, 0);
    } else {
      timeline
        .to(
          headerRef.current,
          {
            width: "100%",
            top: 0,
            borderRadius: 0,
            backdropFilter: "blur(0px)",
            boxShadow: "0 0 0 rgba(4, 15, 29, 0)",
          },
          0
        )
        .to(
          navbarRef.current,
          { minHeight: expandedHeight, padding: navbarPadding },
          0
        )
        .to(logoRef.current, { scale: 1, transformOrigin: "left center" }, 0)
        .to(navRef.current, { y: 0, scale: 1 }, 0)
        .to(contactRef.current, { scale: 1 }, 0);
    }

    return () => timeline.kill();
  }, [scrolled, mobileOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    handleScroll();
<<<<<<< HEAD

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
=======
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
>>>>>>> 8a10073eda8cabc54efd9b2aea1a41a1a469bc25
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
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  const toggleDropdown = (name) => {
<<<<<<< HEAD
    setActive((current) =>
      current === name ? null : name
    );
=======
    setActive((current) => (current === name ? null : name));
>>>>>>> 8a10073eda8cabc54efd9b2aea1a41a1a469bc25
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
<<<<<<< HEAD

        <p>
          Discover our ideas, capabilities and digital
          experiences.
        </p>

        <Link to={item.basePath || "/"} onClick={closeMenu}>
          Explore section
          <ArrowUpRight size={15} />
=======
        <p>Discover our ideas, capabilities and digital experiences.</p>
        <Link to={item.basePath} onClick={closeMenu}>
          Explore section <ArrowUpRight size={15} />
>>>>>>> 8a10073eda8cabc54efd9b2aea1a41a1a469bc25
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
        ref={headerRef}
        className={`firevy-header ${scrolled ? "scrolled" : ""} ${
          mobileOpen ? "menu-open" : ""
        }`}
      >
        <div className="firevy-navbar" ref={navbarRef}>
          <Link
            to="/"
            ref={logoRef}
            className="firevy-brand"
            onClick={closeMenu}
            aria-label="Firevy home"
          >
            <Logo />
          </Link>

<<<<<<< HEAD
          {/* DESKTOP NAVIGATION */}
          <nav
            className="firevy-desktop-nav"
            aria-label="Main navigation"
          >
            {(headerNavigation || []).map((item) => (
=======
          <nav
            className="firevy-desktop-nav"
            aria-label="Main navigation"
            ref={navRef}
          >
            {headerNavigation.map((item) => (
>>>>>>> 8a10073eda8cabc54efd9b2aea1a41a1a469bc25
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

          <div className="firevy-header-actions">
            <button
              type="button"
              className="firevy-theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-pressed={theme === "dark"}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Link
              ref={contactRef}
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

<<<<<<< HEAD
        {/* MOBILE NAVIGATION */}
        <div
          className={`firevy-mobile-nav ${
            mobileOpen ? "show" : ""
          }`}
        >
=======
        <div className={`firevy-mobile-nav ${mobileOpen ? "show" : ""}`}>
>>>>>>> 8a10073eda8cabc54efd9b2aea1a41a1a469bc25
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
<<<<<<< HEAD
                  <span className="mobile-nav-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>

=======
                  <span className="mobile-nav-index">0{index + 1}</span>
>>>>>>> 8a10073eda8cabc54efd9b2aea1a41a1a469bc25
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
<<<<<<< HEAD
                  className={
                    active === aboutNavigation.name
                      ? "rotated"
                      : ""
                  }
=======
                  className={active === aboutNavigation.name ? "rotated" : ""}
>>>>>>> 8a10073eda8cabc54efd9b2aea1a41a1a469bc25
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
