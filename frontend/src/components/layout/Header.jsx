import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "../common/Logo";
import { navLinks } from "../../data/navigation";

/**
 * Sticky site navigation header with responsive mobile drawer toggle.
 */
export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container nav-wrap">
        <Logo />
        <nav className={open ? "nav open" : "nav"}>
          {navLinks.map(({ label, href }) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">
          Let's talk <ArrowUpRight size={16} />
        </a>
        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
