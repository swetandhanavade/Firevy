import React from "react";
import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import ScrollToTop from "../common/ScrollToTop";

/**
 * Shared page shell rendering sticky header, active route content, and footer
 * with permanent light theme.
 */
export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer theme="light" />
    </>
  );
}
