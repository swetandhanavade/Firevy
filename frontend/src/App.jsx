
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router";

import Layout from "./components/layout/Layout";

import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import WorkPage from "./pages/WorkPage";
import AboutPage from "./pages/AboutPage";
import ProcessPage from "./pages/ProcessPage";
import ResourcesPage from "./pages/ResourcesPage";
import CompanyPage from "./pages/CompanyPage";
import ContactPage from "./pages/ContactPage";
import Portfolio from "./pages/Portfolio";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>

          {/* HOME */}
          <Route path="/" element={<HomePage />} />

          {/* SERVICES */}
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServicesPage />} />

          {/* WORK */}
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<WorkPage />} />

          {/* PORTFOLIO MAIN PAGE */}
          <Route
            path="/portfolio"
            element={<Portfolio />}
          />

          {/* PORTFOLIO CATEGORY PAGES */}
          <Route
            path="/portfolio/:category"
            element={<Portfolio />}
          />

          {/* INDIVIDUAL PROJECT DETAILS */}
          <Route
            path="/portfolio/:category/:projectSlug"
            element={<Portfolio />}
          />

          {/* ABOUT */}
          <Route path="/about" element={<AboutPage />} />

          {/* PROCESS */}
          <Route path="/process" element={<ProcessPage />} />

          {/* RESOURCES */}
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/resources/:slug" element={<ResourcesPage />} />
<<<<<<< HEAD
          <Route path="/company" element={<Navigate to="/company/about-firevy" replace />} />
=======

          {/* COMPANY */}
>>>>>>> 03765da (updated)
          <Route path="/company/:slug" element={<CompanyPage />} />

          {/* CONTACT */}
          <Route path="/contact" element={<ContactPage />} />

          {/* 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}
