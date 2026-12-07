
import React from "react";
import { Link } from "react-router";

export default function Logo() {
  return (
    <Link
      to="/"
      aria-label="Firevy Home"
      className="firevy-logo-link"
    >
      <img
        src="/images/firevy-logo.png"
        alt="Firevy"
        className="firevy-logo-image"
      />
    </Link>
  );
}
