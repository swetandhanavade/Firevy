
import React from "react";
import { Link } from "react-router";
import whiteLogo from "../../assets/firevy_logo_white.png";

export default function Logo({ theme = "light" }) {
  return (
    <Link
      to="/"
      aria-label="Firevy Home"
      className="firevy-logo-link"
    >
      <img
        src={theme === "dark" ? whiteLogo : "/images/firevy-logo.png"}
        alt="Firevy"
        className="firevy-logo-image"
      />
    </Link>
  );
}
