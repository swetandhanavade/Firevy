import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Minus,
  Palette,
  Pause,
  Play,
  Plus,
  Quote,
  Rocket,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import "../../styles/Hero.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

const heroPrinciples = [
  { number: "01", label: "Ideas into impact" },
  { number: "02", label: "Creative minds" },
  { number: "03", label: "Real results" },
];

const brands = [
  { name: "Google" },
  { name: "Microsoft" },
  { name: "Amazon" },
  { name: "Meta" },
  { name: "Adobe" },
  { name: "IBM" },
  { name: "NVIDIA" },
  { name: "Oracle" },
  { name: "Salesforce" },
];

const whoWeAreNotes = [
  {
    label: "Strategy first",
    value: "Every decision starts with your business goals.",
  },
  {
    label: "Design that connects",
    value: "Thoughtful experiences made for real people.",
  },
  {
    label: "Technology that scales",
    value: "Flexible digital foundations for future growth.",
  },
];

const services = [
  {
    number: "01",
    slug: "custom-software",
    icon: Code2,
    title: "Web Development",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
    description:
      "Fast, scalable and high-performing websites built to turn visitors into customers.",
    tags: ["React", "Node.js", "Next.js"],
  },
  {
    number: "02",
    slug: "web-mobile-apps",
    icon: Smartphone,
    title: "App Development",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=85",
    description:
      "Powerful mobile experiences designed around your users and business goals.",
    tags: ["Mobile Apps", "Cross Platform"],
  },
  {
    number: "03",
    slug: "product-ux-design",
    icon: Palette,
    title: "UI/UX Design",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=85",
    description:
      "Beautiful, intuitive digital experiences that make every interaction feel effortless.",
    tags: ["Product Design", "Prototyping"],
  },
  {
    number: "04",
    slug: "custom-software",
    icon: ShoppingBag,
    title: "E-Commerce",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=85",
    description:
      "Conversion-focused online stores that make shopping simple and seamless.",
    tags: ["Online Stores", "Payments"],
  },
  {
    number: "05",
    slug: "technical-seo",
    icon: Search,
    title: "Digital Growth",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
    description:
      "Smart digital strategies that improve visibility, reach and business growth.",
    tags: ["SEO", "Marketing"],
  },
  {
    number: "06",
    slug: "ai-automation",
    icon: Sparkles,
    title: "AI Solutions",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85",
    description:
      "Practical AI-powered tools that automate workflows and unlock new possibilities.",
    tags: ["Automation", "AI"],
  },
];

const projects = [
  {
    number: "01",
    category: "Brand Experience",
    title: "Digital experiences that inspire",
    description:
      "A modern digital presence built to make brands stand out.",
    video: "/videos/work-brand.mp4",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "02",
    category: "E-Commerce",
    title: "Shopping made effortless",
    description:
      "A seamless shopping experience focused on simplicity and speed.",
    video: "/videos/work-ecom.mp4",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "03",
    category: "Web Application",
    title: "Technology with purpose",
    description:
      "A scalable platform designed to solve real business challenges.",
    video: "/videos/work-webapp.mp4",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    summary:
      "We understand your business, audience and goals before planning the right solution.",
    detail:
      "Every engagement begins with clarity—mapping user needs, constraints, and measurable outcomes so we solve the right problem.",
    focus: "Discovery & Strategy",
    icon: Search,
  },
  {
    number: "02",
    title: "Design",
    summary:
      "We create thoughtful interfaces and experiences that bring your ideas to life.",
    detail:
      "Structured wireframes, design systems, and prototypes ensure every interaction feels clear, consistent, and effortless.",
    focus: "UX & Visual Craft",
    icon: Palette,
  },
  {
    number: "03",
    title: "Develop",
    summary:
      "Our team builds scalable, responsive and reliable digital products.",
    detail:
      "Modern React, Node.js, cloud, and mobile engineering backed by thorough testing and security best practices.",
    focus: "Engineering & Quality",
    icon: Code2,
  },
  {
    number: "04",
    title: "Deliver",
    summary:
      "We launch, test and optimize your product for long-term success.",
    detail:
      "Launch is the start of real-world learning—we stay engaged to refine performance and support your next stage of growth.",
    focus: "Launch & Evolution",
    icon: Rocket,
  },
];

const industries = [
  "Technology",
  "Healthcare",
  "E-Commerce",
  "Education",
  "Finance",
  "Real Estate",
  "Travel",
  "Startups",
];

function Counter({ value, suffix = "", label }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let animationFrame;
    const animate = () => {
      const duration = 1400;
      const start = performance.now();

      const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(eased * value));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(update);
        }
      };

      animationFrame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  return (
    <div className="hm-metric-item">
      <strong ref={ref}>
        {count}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

function HomeLabel({ children }) {
  return (
    <div className="hm-label">
      <span className="hm-dot" aria-hidden="true" />
      {children}
    </div>
  );
}

export default function Hero() {
  const [activeStep, setActiveStep] = useState(0);
  const [reelPlaying, setReelPlaying] = useState(true);
  const homeRef = useRef(null);
  const reelVideoRef = useRef(null);

  const toggleReel = () => {
    const video = reelVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setReelPlaying(true);
    } else {
      video.pause();
      setReelPlaying(false);
    }
  };

  useLayoutEffect(() => {
    if (!homeRef.current) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return undefined;

    let ctx;
    let cancelled = false;
    const splits = [];
    const hoverCleanups = [];

    const runAnimations = () => {
      if (cancelled || !homeRef.current) return;

      ctx = gsap.context(() => {
        // 1. Hero kinetic entrance (MadeByShape SplitText cascade)
        const heroTl = gsap.timeline({ defaults: { ease: "expo.out" } });

        const heroLabel = homeRef.current.querySelector(".hm-hero .hm-label");
        if (heroLabel) {
          heroTl.from(heroLabel, { y: 18, opacity: 0, duration: 0.6 }, 0);
        }

        const heroLines = gsap.utils.toArray(".hm-hero-line", homeRef.current);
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
              stagger: { each: 0.015, from: "start" },
            },
            0.08
          );
        }

        const heroLead = homeRef.current.querySelector(".hm-hero-lead");
        if (heroLead) {
          const leadSplit = SplitText.create(heroLead, {
            type: "lines,words",
            mask: "lines",
            wordsClass: "hm-split-word",
          });
          splits.push(leadSplit);
          heroTl.from(
            leadSplit.lines,
            {
              yPercent: 110,
              opacity: 0,
              duration: 0.85,
              ease: "power4.out",
              stagger: 0.08,
            },
            0.32
          );
        }

        const heroBody = homeRef.current.querySelector(".hm-hero-body");
        if (heroBody) {
          heroTl.from(
            heroBody,
            { y: 18, opacity: 0, duration: 0.7, ease: "power3.out" },
            0.46
          );
        }

        // 2. Oversized display headings ("Services", "Process")
        const giantWords = gsap.utils.toArray(".hm-giant-word", homeRef.current);
        giantWords.forEach((heading) => {
          const wordSplit = SplitText.create(heading, {
            type: "chars",
            mask: "chars",
          });
          splits.push(wordSplit);

          gsap.from(wordSplit.chars, {
            yPercent: 115,
            rotateZ: 4,
            opacity: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.045,
            scrollTrigger: {
              trigger: heading,
              start: "top 86%",
              once: true,
            },
          });

          gsap.to(heading, {
            x: () => (window.innerWidth > 680 ? -28 : -10),
            ease: "none",
            scrollTrigger: {
              trigger: heading.closest("section") || heading,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });

        // 3. Section headings & narrative leads — masked line reveals
        const lineTargets = gsap.utils.toArray(
          ".hm-showcase-statement, .hm-story-heading, .hm-story-lead, .hm-section-title, .hm-approach-desc, .hm-testimonials-intro h2",
          homeRef.current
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

        // 4. Interactive process row titles — hover character wave
        const approachTriggers = gsap.utils.toArray(
          ".hm-approach-trigger",
          homeRef.current
        );
        approachTriggers.forEach((trigger) => {
          const titleEl = trigger.querySelector(".hm-approach-heading h3");
          if (!titleEl) return;
          const rowSplit = SplitText.create(titleEl, {
            type: "words,chars",
            wordsClass: "hm-split-word",
          });
          splits.push(rowSplit);

          const onEnter = () => {
            if (window.matchMedia("(pointer: coarse)").matches) return;
            gsap.fromTo(
              rowSplit.chars,
              { y: 0 },
              {
                y: -4,
                duration: 0.22,
                ease: "power2.out",
                stagger: { each: 0.012, yoyo: true, repeat: 1 },
                overwrite: "auto",
              }
            );
          };

          trigger.addEventListener("mouseenter", onEnter);
          hoverCleanups.push(() =>
            trigger.removeEventListener("mouseenter", onEnter)
          );
        });

        // 5. Closing CTA oversized headline — masked char cascade
        const closingLines = gsap.utils.toArray(
          ".hm-closing-line",
          homeRef.current
        );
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
            stagger: 0.02,
            scrollTrigger: {
              trigger: ".hm-closing-title",
              start: "top 86%",
              once: true,
            },
          });
        }
      }, homeRef);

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
    <main className="firevy-home" ref={homeRef}>
      {/* SECTION 1: HERO & STUDIO SHOWCASE (MadeByShape showreel layout) */}
      <section className="hm-hero" id="home">
        <div className="hm-shell">
          <HomeLabel>Digital innovation studio</HomeLabel>

          <h1 className="hm-hero-title">
            <span className="hm-hero-line">Build what&rsquo;s next.</span>
            <span className="hm-hero-line">Make it matter.</span>
          </h1>

          <div className="hm-hero-split">
            <div className="hm-hero-principles" aria-label="Studio principles">
              {heroPrinciples.map((item) => (
                <div className="hm-principle-item" key={item.number}>
                  <span className="hm-principle-num">{item.number}</span>
                  <span aria-hidden="true">/</span>
                  <span className="hm-principle-label">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="hm-hero-lead-col">
              <p className="hm-hero-lead">
                We design and develop digital experiences that help ambitious
                brands grow, connect and lead in a changing world.
              </p>
              <p className="hm-hero-body">
                Firevy is an independent digital innovation studio bringing
                strategy, creative thinking, and dependable engineering together
                for products built to last.
              </p>

              <div className="hm-hero-actions">
                <Link className="hm-pill-btn" to="/contact">
                  Start a project
                  <span className="hm-pill-icon" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>

                <Link className="hm-text-link" to="/work">
                  Explore our work
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>

          <motion.div
            className="hm-showcase-frame"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <video
              ref={reelVideoRef}
              className="hm-showcase-img hm-showcase-video"
              src="/videos/showreel.mp4"
              poster="/images/team.jpeg"
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="hm-showcase-grid" aria-hidden="true" />
            <div className="hm-showcase-glow" aria-hidden="true" />

            <div className="hm-showcase-top">
              <span className="hm-showcase-tag">
                <i aria-hidden="true" />
                01 / DIGITAL INNOVATION
              </span>
              <div className="hm-showcase-pills">
                <span>Design × Technology</span>
                <span>Creative Thinking</span>
                <span>Smart Technology</span>
                <span>Independent Studio</span>
              </div>
            </div>

            <div className="hm-showcase-bottom">
              <h2 className="hm-showcase-statement">Ideas into impact.</h2>
              <div className="hm-showcase-actions">
                <button
                  type="button"
                  className="hm-reel-toggle"
                  onClick={toggleReel}
                  aria-label={
                    reelPlaying ? "Pause showreel video" : "Play showreel video"
                  }
                >
                  {reelPlaying ? <Pause size={15} /> : <Play size={15} />}
                  <span>{reelPlaying ? "Pause reel" : "Play reel"}</span>
                </button>
                <div className="hm-showcase-stamp" aria-hidden="true">
                  <span>FIREVY</span>
                  <b>
                    Built for
                    <br />
                    what&rsquo;s next
                  </b>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ECOSYSTEM MARQUEE */}
      <div className="hm-shell">
        <div className="hm-marquee-wrap" aria-label="Our technology ecosystem">
          <div className="hm-marquee-track">
            {[0, 1].map((dupIndex) => (
              <div
                className="hm-marquee-group"
                key={dupIndex}
                aria-hidden={dupIndex === 1}
              >
                {brands.map((brand) => (
                  <span
                    className="hm-marquee-item"
                    key={`${dupIndex}-${brand.name}`}
                  >
                    {brand.name}
                    <i className="hm-marquee-dot" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 2: WHO WE ARE & COUNTERS (OurStory layout) */}
      <section className="hm-story" id="who-we-are">
        <div className="hm-shell">
          <div className="hm-rule" aria-hidden="true" />

          <div className="hm-story-grid">
            <aside className="hm-story-aside">
              <HomeLabel>01 / Who we are</HomeLabel>

              <h2 className="hm-story-heading">
                Technology should
                <br />
                work for people.
              </h2>

              <dl className="hm-meta-list">
                {whoWeAreNotes.map((note) => (
                  <div className="hm-meta-row" key={note.label}>
                    <dt>{note.label}</dt>
                    <dd>{note.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>

            <motion.div
              className="hm-story-main"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="hm-story-lead">
                We turn ambitious ideas into extraordinary digital realities.
              </p>
              <p className="hm-story-copy">
                Firevy is a digital innovation studio bringing strategy,
                creativity and technology together. We partner with businesses
                to build meaningful digital products and memorable experiences.
              </p>

              <div className="hm-story-note-box">
                <span className="hm-placeholder-pill">
                  A creative partnership
                </span>
                <p>
                  Great digital work starts with understanding people. We
                  combine creative thinking, purposeful design and modern
                  technology to create solutions that move businesses forward.
                </p>
              </div>

              <div>
                <Link to="/about" className="hm-text-link">
                  More about us <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="hm-metrics-row" aria-label="Studio highlights">
                <Counter value={25} suffix="+" label="Projects delivered" />
                <Counter value={15} suffix="+" label="Happy clients" />
                <Counter value={5} suffix="+" label="Years of learning" />
                <Counter value={100} suffix="%" label="Creative commitment" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHAT WE DO (Services grid) */}
      <section className="hm-band" id="services">
        <div className="hm-shell">
          <div className="hm-rule" aria-hidden="true" />

          <HomeLabel>02 / What we do</HomeLabel>
          <h2 className="hm-giant-word">Services</h2>

          <div className="hm-section-head">
            <div>
              <h3 className="hm-section-title">
                Digital solutions.
                <br />
                Real-world impact.
              </h3>
              <p className="hm-section-desc">
                Strategy, design, engineering, and practical AI brought together
                for modern digital products.
              </p>
            </div>

            <Link to="/services" className="hm-text-link">
              View all services <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="hm-card-grid-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  className="hm-service-card"
                  key={service.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: (index % 3) * 0.04 }}
                >
                  <div className="hm-service-media">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                    />
                    <span className="hm-media-badge">{service.number}</span>
                    <span className="hm-media-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                  </div>

                  <div className="hm-service-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>

                    <div className="hm-card-tags">
                      {service.tags.map((tag) => (
                        <span className="hm-focus-chip" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="hm-card-foot">
                      <Link
                        to={`/services/${service.slug}`}
                        className="hm-text-link"
                        aria-label={`Explore ${service.title}`}
                      >
                        Explore {service.title} <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: SELECTED WORK (OurTeam rollover portrait layout) */}
      <section className="hm-band" id="work">
        <div className="hm-shell">
          <div className="hm-rule" aria-hidden="true" />

          <HomeLabel>03 / Selected work</HomeLabel>

          <div className="hm-section-head" style={{ marginTop: 0 }}>
            <div>
              <h2 className="hm-section-title">
                Made with purpose.
                <br />
                Built to stand out.
              </h2>
              <p className="hm-section-desc">
                A look at digital experiences engineered for clarity, speed, and
                lasting business value.
              </p>
            </div>

            <Link to="/work" className="hm-text-link">
              Explore projects <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="hm-card-grid-3">
            {projects.map((project, index) => (
              <motion.article
                className="hm-work-card"
                key={project.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <Link to="/work" className="hm-work-wrap">
                  {project.video ? (
                    <video
                      src={project.video}
                      poster={project.image}
                      className="hm-work-img hm-work-video"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="hm-work-img"
                      loading="lazy"
                    />
                  )}
                  <div className="hm-work-top">
                    <span className="hm-work-cat">{project.category}</span>
                    <span className="hm-media-badge" style={{ position: "static" }}>
                      {project.number}
                    </span>
                  </div>
                  <div className="hm-work-rollover">
                    <p>{project.description}</p>
                  </div>
                </Link>

                <div className="hm-work-meta">
                  <div>
                    <h3>{project.title}</h3>
                    <span>Project {project.number}</span>
                  </div>
                  <Link
                    to="/work"
                    className="hm-text-link"
                    style={{ padding: "4px 0" }}
                    aria-label={`View ${project.title}`}
                  >
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: HOW WE WORK (OurApproach layout) */}
      <section className="hm-approach" id="how-we-work">
        <div className="hm-shell">
          <div className="hm-rule" aria-hidden="true" />

          <HomeLabel>04 / How we work</HomeLabel>
          <h2 className="hm-giant-word">Process</h2>

          <div className="hm-approach-body">
            <div className="hm-approach-intro">
              <h3 className="hm-approach-desc">
                A clear process. Better outcomes.
              </h3>
              <p className="hm-approach-sub">
                From the first conversation to the final launch, we keep the
                process collaborative, transparent and focused on results.
              </p>
              <Link className="hm-pill-btn" to="/process">
                Discover our process
                <span className="hm-pill-icon" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>

            <div className="hm-approach-list" role="list">
              {processSteps.map((step, index) => {
                const isOpen = activeStep === index;
                return (
                  <motion.div
                    key={step.number}
                    role="listitem"
                    className={`hm-approach-row ${isOpen ? "is-active" : ""}`}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.04 }}
                  >
                    <button
                      type="button"
                      className="hm-approach-trigger"
                      onClick={() => setActiveStep(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      <span className="hm-approach-num">{step.number}</span>
                      <div className="hm-approach-heading">
                        <h3>{step.title}</h3>
                        <p>{step.summary}</p>
                      </div>
                      <span className="hm-approach-toggle" aria-hidden="true">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>

                    <div className="hm-approach-panel">
                      <div className="hm-approach-panel-inner">
                        <p>{step.detail}</p>
                        <span className="hm-focus-chip">{step.focus}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHO WE HELP (WhyFirevy layout) */}
      <section className="hm-why" id="industries">
        <div className="hm-shell">
          <div className="hm-rule" aria-hidden="true" />

          <div className="hm-why-grid">
            <div className="hm-why-lead">
              <HomeLabel>05 / Who we help</HomeLabel>
              <h2 className="hm-section-title">
                Different industries.
                <br />
                One shared ambition.
              </h2>
              <p className="hm-why-sub">
                We work with ambitious teams across industries to turn complex
                challenges into clear digital opportunities.
              </p>

              <div className="hm-why-commitment">
                <span>
                  <span className="hm-dot" aria-hidden="true" />
                  Our commitment
                </span>
                <p>
                  No unnecessary complexity. No technology for technology&rsquo;s
                  sake. Just focused collaboration and work that makes a
                  difference.
                </p>
              </div>
            </div>

            <div className="hm-why-cards">
              {industries.map((industry, index) => (
                <motion.div
                  key={industry}
                  className="hm-why-card"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.03 }}
                >
                  <div className="hm-why-card-left">
                    <span className="hm-why-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{industry}</h3>
                  </div>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: SHARED VISION (Testimonials layout) */}
      <section className="hm-testimonials" id="shared-vision">
        <div className="hm-shell">
          <div className="hm-testimonials-grid">
            <div className="hm-testimonials-intro">
              <HomeLabel>06 / A shared vision</HomeLabel>
              <h2>Think boldly. Build thoughtfully.</h2>
              <p>
                Purposeful design and dependable engineering working side by
                side from day one.
              </p>
            </div>

            <div className="hm-testimonial-card">
              <div className="hm-testimonial-top">
                <span className="hm-quote-badge" aria-hidden="true">
                  <Quote size={17} />
                </span>
                <span className="hm-testimonial-tag">THE FIREVY APPROACH</span>
              </div>

              <blockquote className="hm-testimonial-quote">
                &ldquo;Great things happen when creative thinking meets
                purposeful technology. Let&rsquo;s build something meaningful
                together.&rdquo;
              </blockquote>

              <div className="hm-testimonial-author">
                <strong>Firevy.Co Studio</strong>
                <span>Think boldly. Build thoughtfully.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: CLOSING CTA (AboutCTA layout) */}
      <section className="hm-closing" id="contact">
        <div className="hm-shell">
          <HomeLabel>07 / Let&rsquo;s create something</HomeLabel>

          <h2 className="hm-closing-title">
            <span className="hm-closing-line">Your next big idea</span>
            <span className="hm-closing-line">starts here</span>
          </h2>

          <div className="hm-closing-actions">
            <Link className="hm-pill-btn" to="/contact">
              Let&rsquo;s talk
              <span className="hm-pill-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>

            <Link className="hm-text-link" to="/portfolio">
              Explore our portfolio
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
