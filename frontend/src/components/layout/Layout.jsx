import React, { useState } from "react";
import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import ScrollToTop from "../common/ScrollToTop";

/**
 * Shared page shell rendering sticky header, active route content, and footer.
 */
export default function Layout() {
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

  return (
    <>
      <ScrollToTop />
      <Header theme={theme} setTheme={setTheme} />
      <main>
        <Outlet />
      </main>
      <Footer theme={theme} />
    </>
  );
}
