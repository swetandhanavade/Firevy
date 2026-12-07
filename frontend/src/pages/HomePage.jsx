import React from "react";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Work from "../components/sections/Work";
import About from "../components/sections/About";
import Process from "../components/sections/Process";
import Industries from "../components/sections/Industries";
import Contact from "../components/sections/Contact";

/**
 * Main landing page combining all primary Firevy sections.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Work />
      <About />
      <Process />
      <Industries />
      <Contact />
    </>
  );
}
