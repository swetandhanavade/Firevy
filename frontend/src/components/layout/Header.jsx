<<<<<<< HEAD
=======

>>>>>>> caf0bef4654b786de889cf4aea9ca1cfc427bcd1
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Moon,
  Sun,
} from "lucide-react";
import gsap from "gsap";
<<<<<<< HEAD
import { headerNavigation, aboutNavigation } from "../../data/navigation";
=======
import { headerNavigation } from "../../data/navigation";
>>>>>>> caf0bef4654b786de889cf4aea9ca1cfc427bcd1
import Logo from "../common/Logo";
import "../../styles/Header.css";

/**
 * Sticky site navigation header with GSAP scroll capsule animation,
 * dark/light theme toggle, and independent Company / About Us dropdowns.
 */
export default function Header() {
  const [active, setActive] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light"
  );
  const { pathname } = useLocation();

<<<<<<< HEAD
  const headerRef = useRef(null);
  const navbarRef = useRef(null);
=======
  const navbarRef = useRef(null);
  const headerRef = useRef(null);
>>>>>>> caf0bef4654b786de889cf4aea9ca1cfc427bcd1
  const logoRef = useRef(null);
  const navRef = useRef(null);
  const contactRef = useRef(null);

<<<<<<< HEAD
  /* Animate the glass capsule while keeping navigation visible. */
=======
>>>>>>> caf0bef4654b786de889cf4aea9ca1cfc427bcd1
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const tl = gsap.timeline({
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
      tl.to(
        headerRef.current,
        {
          width: window.innerWidth <= 600 ? "92%" : "94%",
          top: 12,
          borderRadius: mobileOpen ? 24 : 999,
          backdropFilter: "blur(16px)",
          boxShadow: "0 10px 32px rgba(4, 15, 29, 0.28)",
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
        .to(
          logoRef.current,
          { scale: 0.9, transformOrigin: "left center" },
          0
        )
        .to(
          navRef.current,
          { y: -2, scale: 0.97, transformOrigin: "center" },
          0
        )
        .to(
          contactRef.current,
          { scale: 0.92, transformOrigin: "center" },
          0
        );
    } else {
      tl.to(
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

    return () => tl.kill();
  }, [scrolled, mobileOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
<<<<<<< HEAD
=======

>>>>>>> caf0bef4654b786de889cf4aea9ca1cfc427bcd1
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setActive(null);
    setMobileOpen(false);
  }, [pathname]);

  const closeMenu = () => {
    setActive(null);
    setMobileOpen(false);
  };

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    try {
      window.localStorage.setItem("firevy-theme", nextTheme);
    } catch {
      // The selected theme remains active for this page even if storage is unavailable.
    }

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute(
        "content",
        nextTheme === "dark" ? "#111821" : "#ffffff"
      );
    }
  };

  const isSectionActive = (basePath) =>
    pathname === basePath || pathname.startsWith(`${basePath}/`);

  const renderDropdownPanel = (item) => (
    <div
      className={`firevy-dropdown ${
        item.alignRight ? "dropdown-align-right" : ""
      }`}
    >
      <div className="dropdown-intro">
        <span>EXPLORE FIREVY</span>
        <h3>{item.name}</h3>
        <p>Discover our ideas, capabilities and digital experiences.</p>
      </div>

      <div className="dropdown-items">
        {item.items.map(([label, to], i) => (
          <Link to={to} key={label} style={{ "--i": i }} onClick={closeMenu}>
            {label}
            <ArrowUpRight size={16} />
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <header
      className={`firevy-header ${scrolled ? "scrolled" : ""} ${
        mobileOpen ? "menu-open" : ""
      }`}
      ref={headerRef}
    >
      <div className="firevy-navbar" ref={navbarRef}>
        <div className="firevy-brand" ref={logoRef} onClick={closeMenu}>
          <Logo />
        </div>

<<<<<<< HEAD
        {/* DESKTOP NAVIGATION */}
        <nav className="firevy-desktop-nav" ref={navRef}>
          {headerNavigation.map((item) => (
=======
        <nav className="firevy-desktop-nav" ref={navRef}>
          {headerNavigation.map((item, index) => (
>>>>>>> caf0bef4654b786de889cf4aea9ca1cfc427bcd1
            <div
              className={`firevy-nav-item ${
                active === item.name ? "active" : ""
              }`}
              key={item.name}
              onMouseEnter={() => setActive(item.name)}
              onMouseLeave={() => setActive(null)}
            >
              <Link
                to={item.basePath}
                className={`firevy-nav-link ${
                  isSectionActive(item.basePath) ||
                  (item.name === "Company" && pathname.startsWith("/company"))
                    ? "active"
                    : ""
                }`}
                onClick={closeMenu}
              >
                {item.name}
                <ChevronDown size={15} />
              </Link>

              {renderDropdownPanel(item)}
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

          <div
            className={`firevy-nav-item ${
              active === aboutNavigation.name ? "active" : ""
            }`}
            onMouseEnter={() => setActive(aboutNavigation.name)}
            onMouseLeave={() => setActive(null)}
          >
            <div className="firevy-nav-split">
              <Link
                to={aboutNavigation.basePath}
                className={`firevy-nav-link ${
                  pathname === "/about" ? "active" : ""
                }`}
                onClick={closeMenu}
              >
                {aboutNavigation.name}
              </Link>
              <button
                type="button"
                className="firevy-nav-chevron"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive(
                    active === aboutNavigation.name ? null : aboutNavigation.name
                  );
                }}
                aria-expanded={active === aboutNavigation.name}
                aria-label="Toggle About Us dropdown"
              >
                <ChevronDown size={15} />
              </button>
            </div>

            {renderDropdownPanel(aboutNavigation)}
          </div>
        </nav>

        <button
          type="button"
          className="firevy-theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          aria-pressed={theme === "dark"}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        {/* CONTACT BUTTON */}
        <Link
          to="/contact"
          className="firevy-contact-btn"
          ref={contactRef}
          onClick={closeMenu}
        >
          Contact <ArrowUpRight size={17} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="firevy-menu-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div className={`firevy-mobile-nav ${mobileOpen ? "show" : ""}`}>
        {headerNavigation.map((item) => (
          <div className="mobile-nav-group" key={item.name}>
            <button
              type="button"
              className="mobile-nav-title"
              onClick={() =>
                setActive(active === item.name ? null : item.name)
              }
              aria-expanded={active === item.name}
            >
              {item.name}
              <ChevronDown
                size={18}
                className={active === item.name ? "rotated" : ""}
              />
            </button>

            <div
              className={`mobile-submenu ${
                active === item.name ? "expanded" : ""
              }`}
            >
              {item.items.map(([label, to]) => (
                <Link to={to} key={label} onClick={closeMenu}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
        ))}

        <Link to="/work" className="mobile-direct-link" onClick={closeMenu}>
          Our Work <ArrowUpRight size={17} />
        </Link>

        <div className="mobile-nav-group">
          <div className="mobile-nav-title mobile-nav-split">
            <Link
              to={aboutNavigation.basePath}
              className="mobile-nav-link"
              onClick={closeMenu}
            >
              {aboutNavigation.name}
            </Link>
            <button
              type="button"
              className="mobile-nav-chevron"
              onClick={() =>
                setActive(
                  active === aboutNavigation.name ? null : aboutNavigation.name
                )
              }
              aria-expanded={active === aboutNavigation.name}
              aria-label="Toggle About Us submenu"
            >
              <ChevronDown
                size={18}
                className={active === aboutNavigation.name ? "rotated" : ""}
              />
            </button>
          </div>

          <div
            className={`mobile-submenu ${
              active === aboutNavigation.name ? "expanded" : ""
            }`}
          >
            {aboutNavigation.items.map(([label, to]) => (
              <Link to={to} key={label} onClick={closeMenu}>
                {label}
              </Link>
            ))}
          </div>
        </div>

        <Link to="/contact" className="mobile-contact-btn" onClick={closeMenu}>
          Contact Us <ArrowUpRight size={18} />
        </Link>
      </div>
    </header>
  );
}
