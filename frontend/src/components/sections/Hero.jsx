import React, { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  Palette,
  Quote,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { testimonials } from "../../data/aboutData";
import StudioSlider from "../services/StudioSlider";
import showreelVideo from "../../assets/videos/showreel.mp4";
import workBrandVideo from "../../assets/videos/work-brand.mp4";
import workEcomVideo from "../../assets/videos/work-ecom.mp4";
import workWebappVideo from "../../assets/videos/work-webapp.mp4";
import culturePoster from "../../assets/about/our_culture.JPG";
import "../../styles/Hero.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

const PARTNER_MARQUEE = [
  "Google",
  "Microsoft",
  "Amazon",
  "Meta",
  "Adobe",
  "IBM",
  "NVIDIA",
  "Oracle",
  "Salesforce",
  "ISO 27001",
  "Clutch",
];

const FEATURED_WORK = [
  {
    slug: "nexaflow-enterprise-erp-portal",
    to: "/portfolio/enterprise-software/nexaflow-enterprise-erp-portal",
    year: "2026",
    client: "NexaFlow Systems",
    category: "Enterprise Software",
    title: "Unified ERP & operations portal for multi-region teams.",
    metric: "48% faster order-to-invoice cycle",
    video: workWebappVideo,
  },
  {
    slug: "medpulse-patient-clinician-suite",
    to: "/portfolio/web-mobile/medpulse-patient-clinician-suite",
    year: "2025",
    client: "MedPulse Health IT",
    category: "Web & Mobile",
    title: "Cross-platform patient & clinician scheduling suite.",
    metric: "40% fewer missed appointments",
    video: workEcomVideo,
  },
  {
    slug: "vantage-ai-ticket-triage-automation",
    to: "/portfolio/ai-data/vantage-ai-ticket-triage-automation",
    year: "2026",
    client: "Vantage Data Desk",
    category: "AI & Data",
    title: "AI-assisted IT ticket triage & compliance reporting.",
    metric: "62% reduction in manual triage",
    video: workBrandVideo,
  },
  {
    slug: "cargolink-cloud-devops-migration",
    to: "/portfolio/cloud-devops/cargolink-cloud-devops-migration",
    year: "2025",
    client: "CargoLink Logistics",
    category: "Cloud & DevOps",
    title: "Zero-downtime AWS migration & automated CI/CD.",
    metric: "65% faster production releases",
    image: culturePoster,
  },
];

const EXPERTISE_CARDS = [
  {
    num: "01",
    slug: "product-ux-design",
    icon: Palette,
    title: "Product & UX Design",
    desc: "Research-led interface design, interactive prototypes, and tokenized design systems crafted for clarity.",
    tags: ["Figma Systems", "User Flows", "WCAG AA"],
  },
  {
    num: "02",
    slug: "custom-software",
    icon: Code2,
    title: "Custom Software",
    desc: "Enterprise platforms, SaaS architectures, and core internal tooling engineered to replace legacy friction.",
    tags: ["React & Next.js", "Node.js", "PostgreSQL"],
  },
  {
    num: "03",
    slug: "web-mobile-apps",
    icon: Smartphone,
    title: "Web & Mobile Apps",
    desc: "Responsive web applications and native-grade iOS/Android experiences built around real users.",
    tags: ["React Native", "Flutter", "Progressive Web"],
  },
  {
    num: "04",
    slug: "cloud-devops",
    icon: Cloud,
    title: "Cloud & DevOps",
    desc: "Resilient AWS cloud migrations, containerized deployments, and automated CI/CD observability pipelines.",
    tags: ["AWS & Docker", "Kubernetes", "Zero-Downtime CI/CD"],
  },
  {
    num: "05",
    slug: "ai-automation",
    icon: BrainCircuit,
    title: "AI & Automation",
    desc: "Practical enterprise AI copilots, automated document triage, and data workflows with measurable ROI.",
    tags: ["LLM Workflows", "FastAPI", "Intelligent Triage"],
  },
  {
    num: "06",
    slug: "quality-security",
    icon: ShieldCheck,
    title: "Quality & Security",
    desc: "ISO 27001:2013 aligned QA engineering, automated test suites, and thorough performance hardening.",
    tags: ["Automated QA", "Security Audits", "ISO 27001"],
  },
];

const STUDIO_PROMPTS = [
  {
    id: "why",
    label: "Why partner with Firevy.Co?",
    eyebrow: "23+ YEARS • SURAT TO GLOBAL",
    answer:
      "Established in 2002 and ISO 27001:2013 certified, Firevy.Co combines two decades of dependable software engineering with thoughtful design—delivering 1500+ products for startups, agencies, and enterprises across 30+ countries.",
    points: ["Direct access to leads & engineers", "Transparent weekly milestones", "Zero agency layers or handoff friction"],
  },
  {
    id: "stack",
    label: "What technologies do you ship?",
    eyebrow: "FULL-STACK & CLOUD",
    answer:
      "Our engineering squads build modern production platforms across React, Next.js, TypeScript, Node.js, Python, Flutter, PostgreSQL, Docker, Kubernetes, and AWS—paired with Figma-backed design systems.",
    points: ["Modular, documented codebases", "High Core Web Vitals & uptime SLAs", "Seamless ERP, CRM & payment integrations"],
  },
  {
    id: "ai",
    label: "How do you integrate AI safely?",
    eyebrow: "ENTERPRISE AI & SECURITY",
    answer:
      "We deploy practical AI copilots, smart ticket routing, and workflow automation inside strict ISO 27001 security boundaries—with human-in-the-loop verification and full audit visibility.",
    points: ["Private & compliant data pipelines", "Measurable cycle-time reduction", "No black-box hype—built for daily use"],
  },
  {
    id: "engage",
    label: "How quickly can we start?",
    eyebrow: "FLEXIBLE ENGAGEMENT",
    answer:
      "Whether you need a focused 3-week design & architecture sprint or a dedicated cross-functional engineering squad, we align scope in days and kick off with clear ownership from day one.",
    points: ["Product & MVP sprints", "Dedicated full-stack squads", "Ongoing SLA care & optimization"],
  },
];

function ShapeCorner({ className = "" }) {
  return (
    <svg
      className={`mbs-corner ${className}`}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path d="M40 0H0V40C0 17.9086 17.9086 0 40 0Z" fill="currentColor" />
    </svg>
  );
}

/**
 * MadeByShape-inspired Firevy homepage:
 * 1. Top-left cutout video showreel hero
 * 2. Indented editorial manifesto + metrics + client ticker
 * 3. Staggered 2-column video/visual case study showcase
 * 4. Dark obsidian horizontal capabilities band
 * 5. Sharing-the-love statement + rotating partner testimonials
 * 6. Interactive studio Q&A prompt band
 * 7. Closing CTA cascading into the footer
 */
export default function Hero() {
  const pageRef = useRef(null);
  const expertiseTrackRef = useRef(null);

  const [activeReview, setActiveReview] = useState(0);
  const [activePromptId, setActivePromptId] = useState(STUDIO_PROMPTS[0].id);
  const [expAtStart, setExpAtStart] = useState(true);
  const [expAtEnd, setExpAtEnd] = useState(false);

  const syncExpertiseEdges = () => {
    const track = expertiseTrackRef.current;
    if (!track) return;
    setExpAtStart(track.scrollLeft <= 4);
    setExpAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  };

  const scrollExpertise = (dir) => {
    const track = expertiseTrackRef.current;
    if (!track) return;
    const card = track.querySelector(".mbs-exp-card");
    const step = card ? card.getBoundingClientRect().width + 20 : 340;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  useLayoutEffect(() => {
    syncExpertiseEdges();
    const track = expertiseTrackRef.current;
    if (!track) return undefined;
    track.addEventListener("scroll", syncExpertiseEdges, { passive: true });
    window.addEventListener("resize", syncExpertiseEdges);
    return () => {
      track.removeEventListener("scroll", syncExpertiseEdges);
      window.removeEventListener("resize", syncExpertiseEdges);
    };
  }, []);

  const currentReview = testimonials[activeReview];
  const currentPrompt =
    STUDIO_PROMPTS.find((p) => p.id === activePromptId) || STUDIO_PROMPTS[0];

  useLayoutEffect(() => {
    if (!pageRef.current) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return undefined;

    let ctx;
    let cancelled = false;
    const splits = [];
    const hoverCleanups = [];

    const runAnimations = () => {
      if (cancelled || !pageRef.current) return;

      ctx = gsap.context(() => {
        // 1. Hero kinetic entrance (MadeByShape SplitText cascade)
        const heroTl = gsap.timeline({ defaults: { ease: "expo.out" } });

        const heroLabel = pageRef.current.querySelector(".mbs-hero-cutout .hm-label");
        if (heroLabel) {
          heroTl.from(heroLabel, { y: 16, opacity: 0, duration: 0.55 }, 0);
        }

        const heroLines = gsap.utils.toArray(".mbs-hero-line", pageRef.current);
        if (heroLines.length) {
          const titleSplit = SplitText.create(heroLines, {
            type: "words,chars",
            wordsClass: "hm-split-word",
          });
          splits.push(titleSplit);
          heroTl.from(
            titleSplit.chars,
            {
              yPercent: 115,
              rotateZ: 3,
              opacity: 0,
              duration: 0.95,
              stagger: { each: 0.014, from: "start" },
            },
            0.08
          );
        }

        const ctaNotch = pageRef.current.querySelector(".mbs-hero-cta-notch");
        if (ctaNotch) {
          heroTl.from(ctaNotch, { y: 16, opacity: 0, duration: 0.65 }, 0.35);
        }

        // 2. Masked line reveals across editorial headlines & manifesto statements
        const lineTargets = gsap.utils.toArray(
          ".mbs-manifesto-title, .mbs-section-heading, .mbs-exp-heading, .mbs-love-heading, .mbs-ai-heading, .sp-slider-head h2",
          pageRef.current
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

        // 3. Staggered reveal on hero manifesto metrics & work cards
        const statStrong = pageRef.current.querySelectorAll(".mbs-stat strong");
        if (statStrong.length) {
          gsap.from(statStrong, {
            y: 26,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: ".mbs-stats-strip",
              start: "top 88%",
              once: true,
            },
          });
        }

        const workCards = gsap.utils.toArray(".mbs-work-card", pageRef.current);
        if (workCards.length) {
          gsap.from(workCards, {
            y: 34,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: ".mbs-work-grid",
              start: "top 85%",
              once: true,
            },
          });
        }

        const expCards = gsap.utils.toArray(".mbs-exp-card", pageRef.current);
        if (expCards.length) {
          gsap.from(expCards, {
            y: 18,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.06,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".mbs-exp-track",
              start: "top 90%",
              once: true,
            },
          });
        }

        // 4. Hover character wave on work titles
        workCards.forEach((card) => {
          const heading = card.querySelector("h3");
          if (!heading) return;
          const cardSplit = SplitText.create(heading, {
            type: "words,chars",
            wordsClass: "hm-split-word",
          });
          splits.push(cardSplit);

          const onEnter = () => {
            if (window.matchMedia("(pointer: coarse)").matches) return;
            gsap.fromTo(
              cardSplit.chars,
              { y: 0 },
              {
                y: -3,
                duration: 0.2,
                ease: "power2.out",
                stagger: { each: 0.01, yoyo: true, repeat: 1 },
                overwrite: "auto",
              }
            );
          };

          card.addEventListener("mouseenter", onEnter);
          hoverCleanups.push(() => card.removeEventListener("mouseenter", onEnter));
        });

        // 5. Closing CTA oversized headline — masked char cascade
        const closingLines = gsap.utils.toArray(".mbs-closing-line", pageRef.current);
        if (closingLines.length) {
          const closingSplit = SplitText.create(closingLines, {
            type: "words,chars",
            wordsClass: "hm-split-word",
          });
          splits.push(closingSplit);

          gsap.from(closingSplit.chars, {
            yPercent: 115,
            rotateZ: 3,
            opacity: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.018,
            scrollTrigger: {
              trigger: ".mbs-closing-title",
              start: "top 86%",
              once: true,
            },
          });
        }
      }, pageRef);

      ScrollTrigger.refresh();
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(runAnimations);
    } else {
      runAnimations();
    }

    return () => {
      cancelled = true;
      hoverCleanups.forEach((fn) => fn());
      splits.forEach((s) => s.revert());
      ctx?.revert();
    };
  }, []);

  return (
    <main className="firevy-home" ref={pageRef}>
      {/* BAND 1: MADEBYSHAPE-STYLE HERO CUTOUT OVER SHOWREEL VIDEO */}
      <section className="mbs-hero-band" id="home">
        <div className="hm-shell">
          <div className="mbs-hero-stage">
            <video
              className="mbs-hero-video"
              src={showreelVideo}
              preload="auto"
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="mbs-hero-scrim" aria-hidden="true" />
            <div className="mbs-hero-grid-overlay" aria-hidden="true" />

            {/* Signature MadeByShape Top-Left Cutout Card */}
            <div className="mbs-hero-header-block">
              <div className="mbs-hero-cutout">
                <div className="hm-label">
                  <span className="hm-dot" aria-hidden="true" />
                  Digital Product &amp; Engineering Studio
                </div>
                <h1 className="mbs-hero-title">
                  <span className="mbs-hero-line">A software design</span>
                  <span className="mbs-hero-line">&amp; engineering studio</span>
                  <span className="mbs-hero-line">built for scale</span>
                </h1>
                <ShapeCorner className="mbs-corner-tr" />
              </div>

              <div className="mbs-hero-cta-row">
                <div className="mbs-hero-cta-notch">
                  <Link className="hm-pill-btn" to="/contact">
                    Start a project
                    <span className="hm-pill-icon" aria-hidden="true">
                      <ArrowUpRight size={15} />
                    </span>
                  </Link>
                  <ShapeCorner className="mbs-corner-br" />
                </div>
                <ShapeCorner className="mbs-corner-bl" />
              </div>
            </div>

            {/* Bottom Studio Metadata */}
            <div className="mbs-hero-bottom">
              <div className="mbs-hero-badges">
                <span>Est. 2002 • 23+ Years</span>
                <span>ISO 27001:2013 Certified</span>
                <span>1500+ Digital Products</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: WHO WE ARE EDITORIAL MANIFESTO + METRICS + MARQUEE */}
      <section className="mbs-manifesto-band" id="who-we-are">
        <div className="hm-shell">
          <div className="mbs-manifesto-top">
            <div className="hm-label mbs-manifesto-label">
              <span className="hm-dot" aria-hidden="true" />
              Who we are
            </div>

            <h2 className="mbs-manifesto-title">
              An independent web, mobile &amp; software studio established in
              2002 who care, build lasting partnerships, deliver ISO 27001
              quality, and ship products that perform.
            </h2>
          </div>

          <div className="mbs-manifesto-split">
            <div className="mbs-manifesto-copy">
              <p>
                Firevy.Co partners with ambitious startups, digital agencies,
                and global enterprises across 30+ countries—combining thoughtful
                product design, resilient cloud engineering, and practical AI
                under one roof.
              </p>
              <div className="mbs-manifesto-actions">
                <Link className="hm-pill-btn" to="/about">
                  More about Firevy
                  <span className="hm-pill-icon" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
                <Link className="hm-text-link" to="/services">
                  Explore capabilities <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="mbs-stats-strip" aria-label="Firevy studio stats">
              <div className="mbs-stat">
                <strong>23+</strong>
                <span>Years of engineering craft</span>
              </div>
              <div className="mbs-stat">
                <strong>2800+</strong>
                <span>Satisfied global clients</span>
              </div>
              <div className="mbs-stat">
                <strong>1500+</strong>
                <span>Products &amp; platforms shipped</span>
              </div>
            </div>
          </div>

          <div className="hm-marquee-wrap" aria-label="Ecosystem & platforms">
            <div className="hm-marquee-track">
              {[0, 1].map((dupIndex) => (
                <div
                  className="hm-marquee-group"
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                >
                  {PARTNER_MARQUEE.map((brand) => (
                    <span
                      className="hm-marquee-item"
                      key={`${dupIndex}-${brand}`}
                    >
                      {brand}
                      <i className="hm-marquee-dot" aria-hidden="true" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3: SELECTED WORK (STAGGERED 2-COLUMN VIDEO SHOWCASE) */}
      <section className="mbs-work-band" id="work">
        <div className="hm-shell">
          <div className="mbs-work-head">
            <div>
              <div className="hm-label">
                <span className="hm-dot" aria-hidden="true" />
                Our Work
              </div>
              <h2 className="mbs-section-heading">
                Take a look at our projects
              </h2>
            </div>

            <Link className="hm-pill-btn" to="/portfolio">
              View all work
              <span className="hm-pill-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>

          <div className="mbs-work-grid">
            {FEATURED_WORK.map((project, idx) => (
              <Link
                to={project.to}
                key={project.slug}
                className={`mbs-work-card ${
                  idx % 2 === 1 ? "is-staggered" : ""
                }`}
              >
                <div className="mbs-work-media">
                  {project.video ? (
                    <video
                      src={project.video}
                      preload="auto"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  ) : (
                    <img src={project.image} alt={project.title} loading="lazy" />
                  )}

                  <div className="mbs-work-cutout">
                    <span>
                      {project.year} • {project.client}
                    </span>
                    <ShapeCorner className="mbs-corner-work-tr" />
                    <ShapeCorner className="mbs-corner-work-bl" />
                  </div>

                  <span className="mbs-work-category">{project.category}</span>
                </div>

                <div className="mbs-work-info">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.metric}</p>
                  </div>
                  <span className="mbs-work-arrow" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 4: DARK OBSIDIAN EXPERTISE SHOWCASE */}
      <section className="mbs-expertise-wrap" id="services">
        <div className="mbs-expertise-band">
          <div className="mbs-exp-glow" aria-hidden="true" />
          <div className="hm-shell">
            <div className="mbs-exp-header">
              <div className="mbs-exp-col-label">
                <div className="hm-label mbs-label-light">
                  <span className="hm-dot" aria-hidden="true" />
                  Our Expertise
                </div>
              </div>

              <div className="mbs-exp-col-title">
                <h2 className="mbs-exp-heading">
                  How we take your business to the next level
                </h2>
              </div>

              <div className="mbs-exp-col-copy">
                <p>
                  We are a digital product &amp; software engineering studio
                  with range—built to help you design, ship, and scale modern
                  platforms.
                </p>
                <div className="mbs-exp-controls">
                  <Link className="mbs-light-pill" to="/services">
                    View all services
                    <span className="hm-pill-icon" aria-hidden="true">
                      <ArrowUpRight size={15} />
                    </span>
                  </Link>
                  <div className="mbs-exp-arrows">
                    <button
                      type="button"
                      className="mbs-dark-round-btn"
                      onClick={() => scrollExpertise(-1)}
                      disabled={expAtStart}
                      aria-label="Scroll services left"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="mbs-dark-round-btn"
                      onClick={() => scrollExpertise(1)}
                      disabled={expAtEnd}
                      aria-label="Scroll services right"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mbs-exp-track" ref={expertiseTrackRef}>
              {EXPERTISE_CARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    className="mbs-exp-card"
                  >
                    <div className="mbs-exp-card-top">
                      <span className="mbs-exp-icon">
                        <Icon size={20} />
                      </span>
                      <span className="mbs-exp-num">{item.num}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <div className="mbs-exp-tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <span className="mbs-exp-link">
                      Explore capability <ArrowUpRight size={14} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 5: SHARING THE LOVE + INLINE SERVICE LINKS + REVIEWS */}
      <section className="mbs-love-band" id="sharing-the-love">
        <div className="hm-shell">
          <div className="mbs-love-top">
            <div className="hm-label mbs-love-label">
              <span className="hm-dot" aria-hidden="true" />
              Sharing the love
            </div>

            <h2 className="mbs-love-heading">
              A software and design studio that cares about you and your brand,
              no matter the size or what industry your business is in.
            </h2>
          </div>

          <div className="mbs-love-grid">
            <div className="mbs-love-copy">
              <p>
                Born in 2002, Firevy.Co is an ISO 27001 certified partner
                specialising in{" "}
                <Link to="/services/custom-software" className="mbs-inline-chip">
                  Custom Software
                </Link>
                ,{" "}
                <Link to="/services/web-mobile-apps" className="mbs-inline-chip">
                  Web &amp; Mobile Apps
                </Link>
                ,{" "}
                <Link to="/services/product-ux-design" className="mbs-inline-chip">
                  Product &amp; UX Design
                </Link>
                ,{" "}
                <Link to="/services/cloud-devops" className="mbs-inline-chip">
                  Cloud &amp; DevOps
                </Link>{" "}
                and{" "}
                <Link to="/services/ai-automation" className="mbs-inline-chip">
                  AI &amp; Automation
                </Link>
                .
              </p>
              <p>
                With 2800+ clients worldwide across startups, SaaS, healthcare,
                and enterprise operations, our team works side-by-side with yours
                from strategy through long-term scale.
              </p>
              <Link className="hm-pill-btn" to="/about">
                Meet our studio
                <span className="hm-pill-icon" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>

            <div className="mbs-review-card">
              <div className="mbs-review-top">
                <span className="mbs-quote-badge" aria-hidden="true">
                  <Quote size={16} />
                </span>
                <span className="mbs-review-tag">
                  {currentReview.projectTag}
                </span>
              </div>

              <blockquote className="mbs-review-quote">
                &ldquo;{currentReview.quote}&rdquo;
              </blockquote>

              <div className="mbs-review-bottom">
                <div className="mbs-review-author">
                  <strong>{currentReview.author}</strong>
                  <span>{currentReview.role}</span>
                </div>

                <div className="mbs-review-controls">
                  <button
                    type="button"
                    className="mbs-round-btn"
                    onClick={() =>
                      setActiveReview(
                        (i) => (i - 1 + testimonials.length) % testimonials.length
                      )
                    }
                    aria-label="Previous client review"
                  >
                    <ArrowUpRight size={15} className="mbs-flip-left" />
                  </button>
                  <span className="mbs-review-count">
                    {String(activeReview + 1).padStart(2, "0")} /{" "}
                    {String(testimonials.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    className="mbs-round-btn"
                    onClick={() =>
                      setActiveReview((i) => (i + 1) % testimonials.length)
                    }
                    aria-label="Next client review"
                  >
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 6: LATEST FROM OUR STUDIO */}
      <StudioSlider />

      {/* BAND 7: INTERACTIVE STUDIO HIGHLIGHTS (INSPIRED BY MADEBYSHAPE PROMPT BAND) */}
      <section className="mbs-ai-band">
        <div className="hm-shell">
          <div className="hm-rule" aria-hidden="true" />
          <div className="mbs-ai-grid">
            <div>
              <div className="hm-label">
                <span className="hm-dot" aria-hidden="true" />
                Studio Insights
              </div>
              <h2 className="mbs-ai-heading">
                See what Firevy.Co delivers for ambitious teams
              </h2>

              <div className="mbs-prompt-pills" role="tablist" aria-label="Studio topics">
                {STUDIO_PROMPTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activePromptId === item.id}
                    className={`mbs-prompt-pill ${
                      activePromptId === item.id ? "is-active" : ""
                    }`}
                    onClick={() => setActivePromptId(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mbs-ai-card" role="tabpanel">
              <span className="mbs-ai-eyebrow">{currentPrompt.eyebrow}</span>
              <p className="mbs-ai-answer">{currentPrompt.answer}</p>
              <ul className="mbs-ai-points">
                {currentPrompt.points.map((pt) => (
                  <li key={pt}>
                    <span className="hm-dot" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
              <Link className="hm-text-link" to="/contact">
                Discuss your roadmap <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 7: CLOSING CTA */}
      <section className="mbs-closing-band" id="contact">
        <div className="hm-shell">
          <div className="hm-rule" aria-hidden="true" />
          <div className="hm-label">
            <span className="hm-dot" aria-hidden="true" />
            Have a project in mind?
          </div>

          <h2 className="mbs-closing-title">
            <span className="mbs-closing-line">Do you like what you see?</span>
            <span className="mbs-closing-line">Let&rsquo;s build what&rsquo;s next</span>
          </h2>

          <div className="mbs-closing-actions">
            <Link className="hm-pill-btn" to="/contact">
              Start a project
              <span className="hm-pill-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>

            <Link className="hm-text-link" to="/portfolio">
              Explore all projects
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
