
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Smartphone,
  Cloud,
  BrainCircuit,
  ShieldCheck,
  Layers3,
  Check,
  Sparkles,
  Linkedin,
  Instagram,
  Github,
  Mail,
  MapPin,
  MoveUpRight
} from "lucide-react";

import "./styles/styles.css";
import Header from "./components/Header";

const services = [
  {
    icon: Code2,
    n: "01",
    title: "Custom Software",
    desc: "Purpose-built software that simplifies complex workflows and helps your business move faster.",
    tags: ["Web platforms", "Enterprise apps", "SaaS products"]
  },
  {
    icon: Smartphone,
    n: "02",
    title: "Web & Mobile Apps",
    desc: "Intuitive digital experiences designed around the people who use them every day.",
    tags: ["Web development", "Mobile apps", "UI/UX design"]
  },
  {
    icon: Cloud,
    n: "03",
    title: "Cloud & DevOps",
    desc: "Secure, scalable infrastructure that keeps your products reliable as your business grows.",
    tags: ["Cloud migration", "DevOps", "Integrations"]
  },
  {
    icon: BrainCircuit,
    n: "04",
    title: "AI & Automation",
    desc: "Practical intelligent features and automation that make everyday work more efficient.",
    tags: ["AI solutions", "Workflow automation", "Data insights"]
  },
  {
    icon: ShieldCheck,
    n: "05",
    title: "Quality & Security",
    desc: "Build confidence into every release with thoughtful testing and security practices.",
    tags: ["QA engineering", "Security reviews", "Performance"]
  },
  {
    icon: Layers3,
    n: "06",
    title: "Product Engineering",
    desc: "From first concept to launch and beyond, get a focused team for your product journey.",
    tags: ["Product strategy", "MVP development", "Ongoing support"]
  }
];

const projects = [
  {
    category: "Digital platform",
    title: "Connected experiences, made simpler.",
    client: "Digital product",
    color: "blue",
    initials: "DX",
    description: "A streamlined platform concept built to bring essential tools and information into one clear experience."
  },
  {
    category: "AI & automation",
    title: "Turning complex data into clear decisions.",
    client: "Intelligent systems",
    color: "lavender",
    initials: "AI",
    description: "An intelligent workflow concept designed to reduce repetitive work and surface useful insights."
  },
  {
    category: "Web application",
    title: "A better way to work, together.",
    client: "Business application",
    color: "mint",
    initials: "BA",
    description: "A modern application experience focused on usability, clarity and dependable performance."
  }
];

const process = [
  ["01", "Discover", "We listen, ask the right questions and understand the outcomes that matter."],
  ["02", "Define", "We shape the scope, priorities and technical direction before we build."],
  ["03", "Design & build", "Our team turns the plan into a useful, polished and reliable product."],
  ["04", "Launch & grow", "We support your launch, learn from real use and keep improving."]
];

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Firevy home">
      <span className="logo-mark">f</span>
      <span>
        firevy<span className="logo-dot">.</span>
      </span>
    </a>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid"></div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line"></span>
            DIGITAL ENGINEERING PARTNER
          </div>

          <h1>
            Build what's next.
            <br />
            <span>Make it matter.</span>
          </h1>

          <p className="hero-lead">
            We turn ambitious ideas into useful digital products,
            thoughtful software and technology that moves businesses forward.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">
              Start a project <ArrowUpRight size={18} />
            </a>

            <a className="text-link" href="#work">
              Explore our work <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero-proof">
            <div className="proof-avatars">
              <span>F</span>
              <span>D</span>
              <span>+</span>
            </div>

            <div>
              <strong>People-first engineering</strong>
              <small>Thoughtful teams. Practical outcomes.</small>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>

          <div className="visual-core">
            <div className="core-symbol">
              f<span>.</span>
            </div>
            <div className="core-caption">Ideas into impact</div>
          </div>

          <div className="float-card card-top">
            <span className="float-icon">
              <Sparkles size={17} />
            </span>
            <div>
              <b>Think clearly</b>
              <small>Start with the why</small>
            </div>
          </div>

          <div className="float-card card-bottom">
            <span className="float-icon blue-icon">
              <Code2 size={17} />
            </span>
            <div>
              <b>Build confidently</b>
              <small>Designed for what's next</small>
            </div>
          </div>

          <div className="visual-tag tag-left">STRATEGY</div>
          <div className="visual-tag tag-right">ENGINEERING</div>
        </div>
      </div>

      <div className="container hero-bottom">
        <span>IDEAS</span>
        <i></i>
        <span>DESIGN</span>
        <i></i>
        <span>ENGINEERING</span>
        <i></i>
        <span>GROWTH</span>
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, desc, light = false }) {
  return (
    <div className={"section-head " + (light ? "light" : "")}>
      <div className="eyebrow">
        <span className="eyebrow-line"></span>
        {eyebrow}
      </div>

      <h2>{title}</h2>

      {desc && <p>{desc}</p>}
    </div>
  );
}

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHead
          eyebrow="WHAT WE DO"
          title={
            <>
              Technology with a
              <br />
              <span>clear purpose.</span>
            </>
          }
          desc="The right mix of strategy, design and engineering to take your next idea from possibility to reality."
        />

        <div className="service-grid">
          {services.map(({ icon: Icon, n, title, desc, tags }) => (
            <article className="service-card" key={n}>
              <div className="service-top">
                <span className="service-icon">
                  <Icon size={22} />
                </span>
                <span className="service-number">{n}</span>
              </div>

              <h3>{title}</h3>
              <p>{desc}</p>

              <div className="tag-list">
                {tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <a
                className="card-arrow"
                href="#contact"
                aria-label={"Discuss " + title}
              >
                <ArrowUpRight size={19} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section work-section" id="work">
      <div className="container">
        <div className="work-heading">
          <SectionHead
            eyebrow="SELECTED WORK"
            title={
              <>
                Good ideas deserve
                <br />
                <span>great execution.</span>
              </>
            }
            desc="A glimpse into the kinds of digital challenges we love solving."
          />
        </div>

        <div className="project-grid">
          {projects.map((p, i) => (
            <article
              className={"project-card project-" + p.color}
              key={p.initials}
            >
              <div className="project-art">
                <div className="art-window">
                  <div className="window-bar">
                    <i></i>
                    <i></i>
                    <i></i>
                    <span>{p.client}</span>
                  </div>

                  <div className="art-content">
                    <div className="art-sidebar"></div>

                    <div className="art-main">
                      <div className="art-label">{p.category}</div>
                      <div className="art-title">{p.initials}</div>

                      <div className="art-lines">
                        <i></i>
                        <i></i>
                        <i></i>
                      </div>

                      <div className="art-blocks">
                        <b></b>
                        <b></b>
                        <b></b>
                      </div>
                    </div>
                  </div>
                </div>

                <span className="project-index">0{i + 1}</span>
              </div>

              <div className="project-info">
                <div>
                  <span className="project-category">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>

                <a
                  href="#contact"
                  className="round-arrow"
                  aria-label="Discuss a similar project"
                >
                  <ArrowUpRight />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="work-note">
          <span>Have a challenge in mind?</span>
          <a href="#contact">
            Let's make something useful <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-blue-panel">
            <div className="about-big-type">
              Think
              <br />
              beyond<span>.</span>
            </div>

            <div className="about-orbit">
              <div></div>
              <div></div>
              <div></div>
            </div>

            <span className="about-side-label">FIREVY / OUR APPROACH</span>
          </div>

          <div className="about-stamp">
            <span>BUILT AROUND</span>
            <b>
              YOUR
              <br />
              VISION
            </b>
            <ArrowUpRight size={20} />
          </div>
        </div>

        <div className="about-copy">
          <SectionHead
            eyebrow="A LITTLE ABOUT US"
            title={
              <>
                Technology should
                <br />
                <span>work for people.</span>
              </>
            }
            desc="At Firevy, we believe the best digital solutions start with understanding people and the problems they need to solve."
          />

          <p className="about-body">
            We bring together creative thinking and dependable engineering
            to help businesses create better digital experiences.
            No unnecessary complexity. No technology for technology's sake.
            Just focused collaboration and work that makes a difference.
          </p>

          <a className="text-link" href="#contact">
            Get to know our approach <ArrowRight size={17} />
          </a>

          <div className="about-values">
            <div>
              <b>01</b>
              <span>Curiosity first</span>
            </div>
            <div>
              <b>02</b>
              <span>Clarity always</span>
            </div>
            <div>
              <b>03</b>
              <span>Progress together</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section process-section" id="process">
      <div className="container">
        <SectionHead
          eyebrow="HOW WE WORK"
          title={
            <>
              A clear path from
              <br />
              <span>idea to impact.</span>
            </>
          }
          desc="A collaborative process that keeps the important things in focus at every step."
        />

        <div className="process-grid">
          {process.map(([n, t, d]) => (
            <div className="process-item" key={n}>
              <div className="process-number">
                {n}
                <span>
                  <ArrowUpRight size={16} />
                </span>
              </div>

              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const names = [
    "Healthcare",
    "Retail & eCommerce",
    "Education",
    "Finance",
    "Manufacturing",
    "Professional services",
    "Logistics",
    "Technology"
  ];

  return (
    <section className="industries-section">
      <div className="container industries-wrap">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line"></span>
            WHERE WE HELP
          </div>

          <h2>
            Different industries.
            <br />
            <span>Shared ambition.</span>
          </h2>

          <p>
            We adapt our approach to your world, your users and your goals.
          </p>
        </div>

        <div className="industry-list">
          {names.map((name, i) => (
            <div key={name}>
              <span>0{i + 1}</span>
              {name}
              <ArrowUpRight size={16} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: ""
  });

  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <SectionHead
            eyebrow="LET'S TALK"
            title={
              <>
                Have an idea?
                <br />
                <span>Let's make it real.</span>
              </>
            }
            desc="Tell us what you're thinking. We'll help you work out a practical next step."
          />

          <div className="contact-detail">
            <span>
              <Mail size={18} />
            </span>
            <div>
              <small>EMAIL US</small>
              <a href="mailto:contact@firevy.co">
                contact@firevy.co
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <span>
              <MapPin size={18} />
            </span>
            <div>
              <small>WORKING WITH TEAMS</small>
              <b>Across locations and time zones</b>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <div className="form-heading">
            <span>PROJECT ENQUIRY</span>
            <span className="form-dot"></span>
          </div>

          {sent ? (
            <div className="success-state">
              <div className="success-icon">
                <Check size={25} />
              </div>

              <h3>Thanks for reaching out.</h3>

              <p>
                Your message is ready. Connect this form to your backend
                or email service to receive enquiries.
              </p>

              <button
                type="button"
                className="text-link"
                onClick={() => setSent(false)}
              >
                Send another message <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <>
              <div className="form-row">
                <label>
                  Your name
                  <input
                    name="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Jane Smith"
                    required
                  />
                </label>

                <label>
                  Email address
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update}
                    placeholder="jane@company.com"
                    required
                  />
                </label>
              </div>

              <label>
                What can we help with?
                <select
                  name="service"
                  value={form.service}
                  onChange={update}
                  required
                >
                  <option value="">Choose a service</option>

                  {services.map((s) => (
                    <option key={s.n} value={s.title}>
                      {s.title}
                    </option>
                  ))}

                  <option value="Something else">Something else</option>
                </select>
              </label>

              <label>
                Tell us a little about your project
                <textarea
                  name="message"
                  value={form.message}
                  onChange={update}
                  placeholder="A few details about your idea, goals or challenge..."
                  rows="4"
                  required
                />
              </label>

              <button
                className="btn btn-primary form-submit"
                type="submit"
              >
                Send enquiry <ArrowUpRight size={18} />
              </button>

              <small className="form-privacy">
                We'll only use these details to respond to your enquiry.
              </small>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />

            <p>
              Thoughtful technology.
              <br />
              Meaningful progress.
            </p>

            <div className="socials">
              <a href="#contact" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>

              <a href="#contact" aria-label="Instagram">
                <Instagram size={17} />
              </a>

              <a href="#contact" aria-label="GitHub">
                <Github size={17} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <b>EXPLORE</b>
            <a href="#services">Services</a>
            <a href="#work">Our work</a>
            <a href="#about">About Firevy</a>
            <a href="#process">Our process</a>
          </div>

          <div className="footer-col">
            <b>CAPABILITIES</b>

            {services.slice(0, 4).map((s) => (
              <a key={s.n} href="#services">
                {s.title}
              </a>
            ))}
          </div>

          <div className="footer-cta">
            <span>HAVE A PROJECT IN MIND?</span>

            <h3>
              Let's build
              <br />
              what's next.
            </h3>

            <a href="#contact">
              Start a conversation <MoveUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Firevy. All rights reserved.
          </span>

          <span>Made with purpose.</span>

          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Services />
        <Work />
        <About />
        <Process />
        <Industries />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
