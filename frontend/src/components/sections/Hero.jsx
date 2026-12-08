
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Sparkles,
  Layers3,
  Zap,
  Database,
  Globe2,
  Smartphone,
  CheckCircle2,
  MoveDown,
  Palette,
  ShoppingBag,
  Search,
  Play,
  MousePointer2,
  Cpu,
  Rocket,
} from "lucide-react";

import "../../styles/Hero.css";

const technologies = [
  "React.js",
  "Node.js",
  "Next.js",
  "MongoDB",
  "UI/UX Design",
  "AI Solutions",
  "Cloud",
  "JavaScript",
  "Figma",
];

const services = [
  {
    number: "01",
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
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "02",
    category: "E-Commerce",
    title: "Shopping made effortless",
    description:
      "A seamless shopping experience focused on simplicity and speed.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "03",
    category: "Web Application",
    title: "Technology with purpose",
    description:
      "A scalable platform designed to solve real business challenges.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, audience and goals before planning the right solution.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design",
    description:
      "We create thoughtful interfaces and experiences that bring your ideas to life.",
    icon: Palette,
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Our team builds scalable, responsive and reliable digital products.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We launch, test and optimize your product for long-term success.",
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

function MagneticLink({ children, to, className = "" }) {
  const linkRef = useRef(null);

  const handleMove = (event) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = linkRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    linkRef.current.style.transform = `translate(${x * 0.12}px, ${
      y * 0.12
    }px)`;
  };

  const resetMove = () => {
    if (linkRef.current) {
      linkRef.current.style.transform = "translate(0, 0)";
    }
  };

  return (
    <Link
      ref={linkRef}
      to={to}
      className={`magnetic-link ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={resetMove}
    >
      {children}
    </Link>
  );
}

function Counter({ value, suffix = "", label }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let animationFrame;
    let observer;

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

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  return (
    <div className="counter-item">
      <strong ref={ref}>
        {count}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const elements = document.querySelectorAll(".hero-reveal");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => revealObserver.observe(element));

    const handleMouseMove = (event) => {
      if (!heroRef.current) return;

      const rect = heroRef.current.getBoundingClientRect();

      setCursor({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      });

      if (window.matchMedia("(pointer: coarse)").matches) return;

      const x = (event.clientX / window.innerWidth - 0.5) * 12;
      const y = (event.clientY / window.innerHeight - 0.5) * 12;

      heroRef.current.style.setProperty("--parallax-x", `${x}px`);
      heroRef.current.style.setProperty("--parallax-y", `${y}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      revealObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <main className="firevy-home">
      {/* HERO SECTION */}
      <section className="hero-section" id="home" ref={heroRef}>
        <div className="hero-grid-bg" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div
          className="hero-cursor-glow"
          style={{
            left: cursor.x,
            top: cursor.y,
          }}
        />

        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-status hero-reveal">
              <span className="status-dot" />
              <span>Digital innovation studio</span>
              <ArrowUpRight size={14} />
            </div>

            <h1 className="hero-title hero-reveal">
              Build what's next.
              <br />
              <span>Make it matter.</span>
            </h1>

            <p className="hero-description hero-reveal">
              We design and develop digital experiences that help ambitious
              brands grow, connect and lead in a changing world.
            </p>

            <div className="hero-actions hero-reveal">
              <MagneticLink to="/contact" className="primary-button">
                Start a project
                <ArrowUpRight size={18} />
              </MagneticLink>

              <MagneticLink to="/work" className="secondary-button">
                <span className="play-icon">
                  <Play size={13} fill="currentColor" />
                </span>
                Explore our work
              </MagneticLink>
            </div>

            <div className="hero-trust hero-reveal">
              <div className="trust-avatars">
                <span>F</span>
                <span>D</span>
                <span>W</span>
                <span>+</span>
              </div>
              <div>
                <strong>Ideas into impact</strong>
                <small>Creative minds. Real results.</small>
              </div>
            </div>
          </div>

          {/* 3D ORBIT VISUAL */}
          <div className="hero-visual">
            <div className="orbital-scene">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />

              <div className="orb-core">
                <div className="orb-inner">
                  <div className="orb-shine" />
                  <div className="orb-symbol">
                    <Zap size={55} strokeWidth={1.5} />
                  </div>
                </div>
              </div>

              <div className="orbit-node node-one">
                <Code2 size={19} />
              </div>

              <div className="orbit-node node-two">
                <Database size={19} />
              </div>

              <div className="orbit-node node-three">
                <Sparkles size={19} />
              </div>

              <div className="orbit-node node-four">
                <Globe2 size={19} />
              </div>

              <div className="floating-card floating-card-top">
                <div className="floating-icon">
                  <Layers3 size={18} />
                </div>
                <div>
                  <strong>Creative thinking</strong>
                  <span>Ideas without limits</span>
                </div>
                <CheckCircle2 size={17} className="floating-check" />
              </div>

              <div className="floating-card floating-card-bottom">
                <div className="floating-icon purple-icon">
                  <Cpu size={18} />
                </div>
                <div>
                  <strong>Smart technology</strong>
                  <span>Built for what's next</span>
                </div>
                <span className="live-pill">LIVE</span>
              </div>

              <div className="orbit-caption">
                <span>01 / INNOVATION</span>
                <span>DESIGN × TECHNOLOGY</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-scroll">
            <MoveDown size={16} />
            <span>Scroll to explore</span>
          </div>

          <div className="hero-bottom-right">
            <span>INDEPENDENT DIGITAL STUDIO</span>
            <span className="bottom-line" />
          </div>
        </div>
      </section>

      {/* TECHNOLOGY MARQUEE */}
      <section className="marquee-section">
        <div className="marquee-label">POWERED BY POSSIBILITY</div>
        <div className="marquee-track">
          <div className="marquee-content">
            {[...technologies, ...technologies].map((tech, index) => (
              <span key={`${tech}-${index}`}>
                <Sparkles size={15} />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="intro-section section-padding">
        <div className="section-container intro-grid">
          <div className="section-eyebrow hero-reveal">
            <span>01</span>
            <span>WHO WE ARE</span>
          </div>

          <div className="intro-main">
            <h2 className="intro-heading hero-reveal">
              We turn ambitious ideas into{" "}
              <span>extraordinary digital realities.</span>
            </h2>

            <div className="intro-bottom hero-reveal">
              <p>
                Firevy is a digital innovation studio bringing strategy,
                creativity and technology together. We partner with businesses
                to build meaningful digital products and memorable experiences.
              </p>

              <Link to="/about" className="text-link">
                More about us
                <ArrowUpRight size={19} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* COUNTERS */}
      <section className="stats-section">
        <div className="section-container stats-grid">
          <Counter value={25} suffix="+" label="Projects delivered" />
          <Counter value={15} suffix="+" label="Happy clients" />
          <Counter value={5} suffix="+" label="Years of learning" />
          <Counter value={100} suffix="%" label="Creative commitment" />
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section section-padding" id="services">
        <div className="section-container">
          <div className="section-heading-row hero-reveal">
            <div>
              <div className="section-eyebrow">
                <span>02</span>
                <span>WHAT WE DO</span>
              </div>

              <h2 className="section-title">
                Digital solutions.
                <br />
                <span>Real-world impact.</span>
              </h2>
            </div>

            <Link to="/services" className="text-link heading-link">
              View all services
              <ArrowUpRight size={19} />
            </Link>
          </div>

          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  className="service-card hero-reveal"
                  key={service.number}
                >
                  <div className="service-image">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                    />
                    <span className="service-image-number">
                      {service.number}
                    </span>
                    <span className="service-image-icon">
                      <Icon size={22} />
                    </span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <Link
                    to="/services"
                    aria-label={`Explore ${service.title}`}
                  >
                    <ArrowUpRight size={20} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT VISUAL */}
      <section className="about-section section-padding">
        <div className="section-container about-grid">
          <div className="about-visual hero-reveal">
            <div className="about-image-wrap">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85"
                alt="Creative team collaborating"
                loading="lazy"
              />
            </div>

            <div className="about-floating">
              <Sparkles size={21} />
              <span>Ideas meet innovation.</span>
            </div>

            <div className="about-number">
              <strong>F.</strong>
              <span>FIREVY STUDIO</span>
            </div>
          </div>

          <div className="about-content">
            <div className="section-eyebrow hero-reveal">
              <span>03</span>
              <span>WHY FIREVY</span>
            </div>

            <h2 className="section-title hero-reveal">
              More than a service.
              <br />
              <span>A creative partnership.</span>
            </h2>

            <p className="about-description hero-reveal">
              Great digital work starts with understanding people. We combine
              creative thinking, purposeful design and modern technology to
              create solutions that move businesses forward.
            </p>

            <div className="about-points">
              <div className="about-point hero-reveal">
                <span>
                  <CheckCircle2 size={18} />
                </span>
                <div>
                  <strong>Strategy first</strong>
                  <p>Every decision starts with your business goals.</p>
                </div>
              </div>

              <div className="about-point hero-reveal">
                <span>
                  <CheckCircle2 size={18} />
                </span>
                <div>
                  <strong>Design that connects</strong>
                  <p>Thoughtful experiences made for real people.</p>
                </div>
              </div>

              <div className="about-point hero-reveal">
                <span>
                  <CheckCircle2 size={18} />
                </span>
                <div>
                  <strong>Technology that scales</strong>
                  <p>Flexible digital foundations for future growth.</p>
                </div>
              </div>
            </div>

            <Link to="/about" className="text-link hero-reveal">
              Discover our approach
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="work-section section-padding" id="work">
        <div className="section-container">
          <div className="section-heading-row hero-reveal">
            <div>
              <div className="section-eyebrow">
                <span>04</span>
                <span>SELECTED WORK</span>
              </div>

              <h2 className="section-title">
                Made with purpose.
                <br />
                <span>Built to stand out.</span>
              </h2>
            </div>

            <Link to="/work" className="text-link heading-link">
              Explore projects
              <ArrowUpRight size={19} />
            </Link>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <Link
                to="/work"
                className="project-card hero-reveal"
                key={project.number}
              >
                <div className="project-visual">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                  />
                  <span className="project-number">{project.number}</span>
                  <span className="project-open">
                    <ArrowUpRight size={22} />
                  </span>
                </div>

                <div className="project-info">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process-section section-padding">
        <div className="section-container">
          <div className="section-eyebrow hero-reveal">
            <span>05</span>
            <span>HOW WE WORK</span>
          </div>

          <div className="process-heading-row">
            <h2 className="section-title hero-reveal">
              A clear process.
              <br />
              <span>Better outcomes.</span>
            </h2>

            <p className="process-intro hero-reveal">
              From the first conversation to the final launch, we keep the
              process collaborative, transparent and focused on results.
            </p>
          </div>

          <div className="process-grid">
            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div className="process-card hero-reveal" key={step.number}>
                  <div className="process-top">
                    <span>{step.number}</span>
                    <Icon size={25} />
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>

                  <div className="process-line" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="industries-section section-padding">
        <div className="section-container industries-grid">
          <div>
            <div className="section-eyebrow hero-reveal">
              <span>06</span>
              <span>WHO WE HELP</span>
            </div>

            <h2 className="section-title hero-reveal">
              Different industries.
              <br />
              <span>One shared ambition.</span>
            </h2>

            <p className="industries-description hero-reveal">
              We work with ambitious teams across industries to turn complex
              challenges into clear digital opportunities.
            </p>
          </div>

          <div className="industry-list">
            {industries.map((industry, index) => (
              <div className="industry-item hero-reveal" key={industry}>
                <span className="industry-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong>{industry}</strong>
                <ArrowUpRight size={19} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="testimonial-section section-padding">
        <div className="section-container">
          <div className="testimonial-card hero-reveal">
            <div className="section-eyebrow">
              <span>07</span>
              <span>A SHARED VISION</span>
            </div>

            <div className="quote-mark">“</div>

            <blockquote>
              Great things happen when creative thinking meets purposeful
              technology. Let's build something meaningful together.
            </blockquote>

            <div className="testimonial-bottom">
              <div>
                <strong>THE FIREVY APPROACH</strong>
                <span>Think boldly. Build thoughtfully.</span>
              </div>

              <div className="testimonial-symbol">
                <Sparkles size={27} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="contact-section section-padding" id="contact">
        <div className="section-container">
          <div className="contact-card hero-reveal">
            <div className="contact-orb contact-orb-one" />
            <div className="contact-orb contact-orb-two" />

            <div className="contact-content">
              <div className="section-eyebrow">
                <span>08</span>
                <span>LET'S CREATE SOMETHING</span>
              </div>

              <h2>
                Your next big idea
                <br />
                <span>starts here.</span>
              </h2>

              <p>
                Have a challenge, an idea or a vision? Let's turn it into
                something extraordinary.
              </p>

              <Link to="/contact" className="contact-button">
                Let's talk
                <ArrowUpRight size={20} />
              </Link>
            </div>

            <div className="contact-decoration">
              <div className="contact-ring ring-one" />
              <div className="contact-ring ring-two" />
              <div className="contact-ring ring-three" />
              <div className="contact-center">
                <MousePointer2 size={35} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
