import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { headerNavigation, aboutNavigation } from "../../data/navigation";
import "../../styles/Header.css";

/**
 * Sticky site navigation header opening dedicated pages via react-router Link.
 */
export default function Header() {
  const [active, setActive] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setActive(null);
    setMobileOpen(false);
  }, [pathname]);

  const closeMenu = () => {
    setActive(null);
    setMobileOpen(false);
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
    <header className={`firevy-header ${scrolled ? "scrolled" : ""}`}>
      <div className="firevy-navbar">
        <Link to="/" className="firevy-logo" onClick={closeMenu}>
          firevy<span>.</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="firevy-desktop-nav">
          {headerNavigation.map((item) => (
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

        {/* CONTACT BUTTON */}
        <Link to="/contact" className="firevy-contact-btn" onClick={closeMenu}>
          Contact <ArrowUpRight size={17} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="firevy-menu-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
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
