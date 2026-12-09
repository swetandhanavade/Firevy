
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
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
  const [hidden, setHidden] = useState(false);

  const { pathname } = useLocation();

  const headerRef = useRef(null);
  const lastScrollYRef = useRef(0);

  const navigation = (headerNavigation || [])
    .filter((item) => item.name?.toLowerCase() !== "company")
    .map((item) =>
      item.name?.toLowerCase().includes("portfol")
        ? { ...item, name: "Our Work" }
        : item
    );

  const about = aboutNavigation || {
    name: "About",
    basePath: "/about",
    items: [],
  };

  // Permanent light theme
  useEffect(() => {
    delete document.documentElement.dataset.theme;
    document.documentElement.style.colorScheme = "light";

    try {
      localStorage.removeItem("firevy-theme");
    } catch {
      // Ignore storage errors.
    }

    const themeColor = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (themeColor) {
      themeColor.setAttribute("content", "#ffffff");
    }
  }, []);

  // Scroll direction and floating navbar
  useEffect(() => {
    lastScrollYRef.current = window.scrollY || 0;

    const handleScroll = () => {
      const y = window.scrollY || 0;
      const previous = lastScrollYRef.current;

      setScrolled(y > 24);

      if (active || mobileOpen || y <= 320) {
        setHidden(false);
      } else if (y > previous + 4) {
        setHidden(true);
      } else if (y < previous - 4) {
        setHidden(false);
      }

      lastScrollYRef.current = y;
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [active, mobileOpen]);

  // Entrance animation
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !headerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.7,
        ease: "expo.out",
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  // Close menus when route changes
  useEffect(() => {
    setActive(null);
    setMobileOpen(false);
  }, [pathname]);

  // Prevent background scrolling on mobile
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

  const toggleDropdown = (name) => {
    setActive((current) => (current === name ? null : name));
  };

  const isSectionActive = (basePath) => {
    if (!basePath) return false;

    return (
      pathname === basePath ||
      pathname.startsWith(`${basePath}/`)
    );
  };

  // Desktop mega menu
  const renderDropdownPanel = (item) => (
    <div className="firevy-dropdown">
      <div className="mega-menu-left">
        <div className="mega-menu-heading">
          <span className="mega-eyebrow">
            EXPLORE FIREVY
          </span>

          <h3>{item.name}</h3>

          <p>
            Discover creative ideas, digital solutions and
            experiences built to move your business forward.
          </p>
        </div>

        <div className="mega-menu-links">
          {(item.items || []).map(([label, to], index) => (
            <Link
              to={to}
              key={label}
              className="mega-menu-link"
              style={{ "--item-index": index }}
              onClick={closeMenu}
            >
              <span className="mega-link-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="mega-link-label">{label}</span>
            </Link>
          ))}
        </div>

        <Link
          to={item.basePath || "/"}
          className="mega-view-all"
          onClick={closeMenu}
        >
          View all {item.name}
        </Link>
      </div>

      <div className="mega-menu-feature">
        <div className="mega-feature-image">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85"
            alt="Creative digital workspace"
          />
        </div>

        <div className="mega-feature-content">
          <span>LET'S CREATE SOMETHING GREAT</span>

          <h4>
            Ideas that make
            <br />
            an impact.
          </h4>

          <Link to="/contact" onClick={closeMenu}>
            Start a project
          </Link>
        </div>

        <span className="mega-feature-number">01 / 04</span>
      </div>
    </div>
  );

  // Desktop navigation item
  const renderDesktopDropdown = (item) => (
    <div
      className={`firevy-nav-item ${
        active === item.name ? "active" : ""
      }`}
      key={`${item.name}-navigation`}
      onMouseEnter={() => setActive(item.name)}
      onMouseLeave={() => setActive(null)}
    >
      <div className="firevy-nav-trigger">
        <Link
          to={item.basePath || "/"}
          className={`firevy-nav-link ${
            isSectionActive(item.basePath) ? "active" : ""
          }`}
          onClick={closeMenu}
        >
          {item.name}
        </Link>
      </div>

      {renderDropdownPanel(item)}
    </div>
  );

  // Mobile navigation item
  const renderMobileDropdown = (item, index) => (
    <div className="mobile-nav-group" key={`${item.name}-mobile`}>
      <button
        type="button"
        className="mobile-nav-title"
        onClick={() => toggleDropdown(item.name)}
        aria-expanded={active === item.name}
      >
        <span className="mobile-nav-index">
          {String(index).padStart(2, "0")}
        </span>

        <span>{item.name}</span>
      </button>

      <div
        className={`mobile-submenu ${
          active === item.name ? "expanded" : ""
        }`}
      >
        {(item.items || []).map(([label, to]) => (
          <Link to={to} key={label} onClick={closeMenu}>
            {label}
          </Link>
        ))}

        {item.basePath && (
          <Link to={item.basePath} onClick={closeMenu}>
            View all {item.name}
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <>
      <header
        ref={headerRef}
        className={`firevy-header ${
          scrolled ? "scrolled" : ""
        } ${hidden ? "header-hidden" : ""} ${
          mobileOpen ? "menu-open" : ""
        }`}
      >
        <div className="firevy-navbar">
          {/* LOGO */}
          <div className="firevy-brand" onClick={closeMenu}>
            <Logo theme="light" />
          </div>

          {/* DESKTOP NAVIGATION */}
          <nav
            className="firevy-desktop-nav"
            aria-label="Main navigation"
          >
            {navigation.map(renderDesktopDropdown)}
            {renderDesktopDropdown(about)}
          </nav>

          {/* HEADER CTA AND MOBILE BUTTON */}
          <div className="firevy-header-actions">
            <Link
              to="/contact"
              className="firevy-contact-btn"
              onClick={closeMenu}
            >
              Start a project
            </Link>

            <button
              type="button"
              className="firevy-menu-btn"
              onClick={() => {
                setMobileOpen((open) => !open);
                setActive(null);
              }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={23} /> : <Menu size={23} />}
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

            {navigation.map((item, index) =>
              renderMobileDropdown(item, index + 1)
            )}

            {renderMobileDropdown(about, navigation.length + 1)}

            <Link
              to="/contact"
              className="mobile-contact-btn"
              onClick={closeMenu}
            >
              Start a project
            </Link>

            <div className="mobile-nav-footer">
              <span>CREATIVE THINKING. SMART TECHNOLOGY.</span>
              <span>© FIREVY</span>
            </div>
          </div>
        </div>
      </header>

      {/* DESKTOP BACKDROP */}
      {active && !mobileOpen && (
        <button
          type="button"
          className="firevy-menu-backdrop"
          onClick={closeMenu}
          aria-label="Close navigation dropdown"
        />
      )}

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
