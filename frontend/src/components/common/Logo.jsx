import React from "react";
import { Link } from "react-router";

/**
 * Brand wordmark and emblem linking back to the home route.
 */
export default function Logo() {
  return (
    <Link className="logo" to="/" aria-label="Firevy home">
      <span className="logo-mark">f</span>
      <span>
        firevy<span className="logo-dot">.</span>
      </span>
    </Link>
  );
}
