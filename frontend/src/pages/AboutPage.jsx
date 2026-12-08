import React from "react";
import AboutHero from "../components/sections/AboutHero";
import OurStory from "../components/sections/OurStory";
import OurApproach from "../components/sections/OurApproach";
import OurTeam from "../components/sections/OurTeam";
import WhyFirevy from "../components/sections/WhyFirevy";
import Testimonials from "../components/sections/Testimonials";
import AboutCTA from "../components/sections/AboutCTA";
import StudioSlider from "../components/services/StudioSlider";
import "../styles/ServicesPage.css";
import "../styles/AboutPage.css";

/**
 * Dedicated Firevy About Us page (/about) in the MadeByShape-inspired
 * editorial layout, matching the visual system of ServicesPage.
 */
export default function AboutPage() {
  return (
    <div className="about-page">
      <AboutHero />
      <OurStory />
      <OurApproach />
      <OurTeam />
      <WhyFirevy />
      <Testimonials />
      <AboutCTA />
      <StudioSlider />
    </div>
  );
}
