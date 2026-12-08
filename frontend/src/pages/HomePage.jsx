import React from "react";

import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Work from "../components/sections/Work";
import About from "../components/sections/About";
import Process from "../components/sections/Process";
import Industries from "../components/sections/Industries";
import Contact from "../components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="hm-editorial-tail">
        <Services />
        <Work />
        <About />
        <Process />
        <Industries />
        <Contact />
      </div>
    </>
  );
}
