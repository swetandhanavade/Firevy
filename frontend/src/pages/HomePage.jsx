import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Work from "../components/sections/Work";
import About from "../components/sections/About";
import Process from "../components/sections/Process";
import Industries from "../components/sections/Industries";
import Contact from "../components/sections/Contact";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function HomePage() {
  const tailRef = useRef(null);

  useLayoutEffect(() => {
    if (!tailRef.current) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return undefined;

    let ctx;
    let cancelled = false;
    const splits = [];

    const runAnimations = () => {
      if (cancelled || !tailRef.current) return;

      ctx = gsap.context(() => {
        const lineTargets = gsap.utils.toArray(
          ".section-head h2, .industries-wrap h2, .about-big-type, .contact-lead",
          tailRef.current
        );
        lineTargets.forEach((el) => {
          const lineSplit = SplitText.create(el, {
            type: "lines,words",
            mask: "lines",
            wordsClass: "hm-split-word",
          });
          splits.push(lineSplit);

          gsap.from(lineSplit.lines, {
            yPercent: 110,
            opacity: 0,
            duration: 0.85,
            ease: "power4.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });

        const contactHeroTitle = tailRef.current.querySelector(
          ".contact-hero-title"
        );
        if (contactHeroTitle) {
          gsap.from(contactHeroTitle, {
            y: 28,
            opacity: 0,
            duration: 0.85,
            ease: "power4.out",
            scrollTrigger: {
              trigger: contactHeroTitle,
              start: "top 86%",
              once: true,
            },
          });
        }
      }, tailRef);

      ScrollTrigger.refresh();
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(runAnimations);
    } else {
      runAnimations();
    }

    return () => {
      cancelled = true;
      splits.forEach((s) => s.revert());
      ctx?.revert();
    };
  }, []);

  return (
    <>
      <Hero />
      <div className="hm-editorial-tail" ref={tailRef}>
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
