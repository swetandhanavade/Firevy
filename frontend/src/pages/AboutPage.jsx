
import React, { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Globe2,
  Lightbulb,
  Target,
  ShieldCheck,
  Heart,
  TrendingUp,
  Users,
  BookOpen,
  Code2,
  Smartphone,
  BrainCircuit,
  Layers3,
  Award,
  MapPin,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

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
import "../styles/AboutPageDetails.css";

// =========================================
// ABOUT GALLERY
// =========================================

const aboutGallery = [
  {
    number: "01",
    title: "Technology & Innovation",
    category: "WHAT WE BUILD",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
    className: "ap-gallery-large",
  },
  {
    number: "02",
    title: "Ideas Into Reality",
    category: "OUR APPROACH",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
  {
    number: "03",
    title: "Creative Collaboration",
    category: "OUR CULTURE",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
];

// =========================================
// SERVICES
// =========================================

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Modern, scalable and high-performing websites built around your business goals.",
    tags: ["React", "Next.js", "Node.js"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Intuitive mobile experiences designed to connect businesses with customers.",
    tags: ["Android", "iOS", "Flutter"],
  },
  {
    icon: Layers3,
    title: "Software Development",
    description:
      "Custom software solutions that simplify workflows and support business growth.",
    tags: [".NET", "PHP", "Full Stack"],
  },
  {
    icon: BrainCircuit,
    title: "AI & Emerging Technology",
    description:
      "Intelligent digital solutions that help businesses explore new possibilities.",
    tags: ["AI", "Blockchain", "Automation"],
  },
  {
    icon: Globe2,
    title: "Progressive Web Apps",
    description:
      "App-like web experiences that are accessible, responsive and reliable.",
    tags: ["PWA", "Web Apps", "UX"],
  },
  {
    icon: Users,
    title: "IT Outsourcing",
    description:
      "Flexible technology expertise to extend your team and accelerate delivery.",
    tags: ["Dedicated Teams", "Support", "Consulting"],
  },
];

// =========================================
// CORE VALUES
// =========================================

const coreValues = [
  {
    icon: ShieldCheck,
    number: "01",
    title: "Transparency & Integrity",
    description:
      "We believe in honest communication, clear commitments and doing what is right.",
  },
  {
    icon: Sparkles,
    number: "02",
    title: "Passion for Excellence",
    description:
      "We continuously improve our work and aim to deliver meaningful results.",
  },
  {
    icon: Heart,
    number: "03",
    title: "Customer Sovereignty",
    description:
      "Our customers' goals guide our decisions, priorities and solutions.",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Leadership by Example",
    description:
      "We take ownership, support each other and lead through our actions.",
  },
  {
    icon: CheckCircle2,
    number: "05",
    title: "Responsibility",
    description:
      "We stand behind our work and take responsibility for the outcomes.",
  },
  {
    icon: BookOpen,
    number: "06",
    title: "Continuous Learning",
    description:
      "We stay curious, embrace change and grow with evolving technology.",
  },
];

// =========================================
// LEADERSHIP
// =========================================

const leaders = [
  {
    initials: "TM",
    name: "Mr. Tushil Mayani",
    role: "CEO & Co-Founder",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=85",
  },
  {
    initials: "YM",
    name: "Mr. Yash Mayani",
    role: "CTO & Co-Founder",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=85",
  },
];

// =========================================
// RECOGNITIONS
// =========================================

const recognitions = [
  "GESIA IT Association",
  "ISO 27001:2013",
  "Gujarat Chamber of Commerce & Industry",
  "GoodFirms",
  "SoftwareWorld",
  "Clutch",
  "The Manifest",
];

// =========================================
// GLOBAL OFFICES
// =========================================

const offices = [
  {
    country: "India",
    label: "Headquarters",
    address:
      "2nd Floor, Opp. Vishal Nagar Society, Katargam, Surat – 395004",
  },
  {
    country: "Germany",
    label: "Europe Office",
    address: "Walter Meckauer Str 11, 90478 Nuremberg",
  },
  {
    country: "UAE",
    label: "Middle East Office",
    address: "1st Floor 105, Ahli Residence, Hor Al Anz, Dubai",
  },
  {
    country: "Australia",
    label: "Australia Office",
    address: "U 2B 305 Harborne Street, Glendalough 6016 WA",
  },
  {
    country: "United Kingdom",
    label: "UK Office",
    address: "42 Audley Avenue, Gillingham, ME73AY",
  },
  {
    country: "Canada",
    label: "Canada Office",
    address: "111 Tarawood Lane NE, Unit #403, Calgary AB, T3J 0G8",
  },
];

// =========================================
// REVEAL ANIMATION
// =========================================

function useReveal() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const elements =
      sectionRef.current?.querySelectorAll(".ap-reveal");

    if (!elements?.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("is-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return sectionRef;
}

// =========================================
// SECTION HEADING
// =========================================

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}) {
  return (
    <div
      className={`ap-section-heading ${
        centered ? "is-centered" : ""
      } ap-reveal`}
    >
      <span className="ap-eyebrow">
        <span className="ap-eyebrow-dot" />
        {eyebrow}
      </span>

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  );
}

// =========================================
// ABOUT IMAGE SHOWCASE
// =========================================

function AboutImageShowcase() {
  return (
    <section className="ap-gallery">
      <div className="ap-container">
        <SectionHeading
          eyebrow="INSIDE FIREVY"
          title="Where creativity meets technology."
          description="We bring people, ideas and technology together to create meaningful digital experiences."
          centered
        />

        <div className="ap-gallery-grid">
          {aboutGallery.map((item, index) => (
            <article
              className={`ap-gallery-card ${item.className} ap-reveal`}
              key={item.number}
              style={{ "--ap-delay": `${index * 120}ms` }}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />

              <div className="ap-gallery-overlay">
                <span>{item.category}</span>

                <div className="ap-gallery-card-bottom">
                  <h3>{item.title}</h3>
                  <span className="ap-gallery-number">
                    {item.number}
                  </span>
                </div>

                <span className="ap-gallery-arrow">
                  <ArrowUpRight size={22} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// =========================================
// VISION AND MISSION
// =========================================

function VisionMission() {
  return (
    <section className="ap-vision-section">
      <div className="ap-container ap-vision-grid">
        <article className="ap-vision-card ap-reveal">
          <div className="ap-icon-box">
            <Lightbulb size={25} />
          </div>

          <span className="ap-card-label">OUR VISION</span>

          <h3>Empowering people to achieve more.</h3>

          <p>
            To empower our customers to achieve more through
            technology and become a truly customer-centric company.
          </p>
        </article>

        <article className="ap-vision-card ap-vision-dark ap-reveal">
          <div className="ap-icon-box">
            <Target size={25} />
          </div>

          <span className="ap-card-label">OUR MISSION</span>

          <h3>Technology that creates real value.</h3>

          <p>
            To provide precise services and solutions at the lowest
            possible cost while maintaining quality, reliability and
            customer focus.
          </p>
        </article>
      </div>
    </section>
  );
}

// =========================================
// EXPERIENCE
// =========================================

function Experience() {
  const stats = [
    { value: "23+", label: "Years of technology experience" },
    { value: "2002", label: "Year established" },
    { value: "Global", label: "Business presence" },
    { value: "360°", label: "Technology solutions" },
  ];

  return (
    <section className="ap-experience">
      <div className="ap-container">
        <div className="ap-experience-inner ap-reveal">
          <div className="ap-experience-copy">
            <span className="ap-eyebrow">OUR JOURNEY</span>

            <h2>
              Experience that moves
              <span> businesses forward.</span>
            </h2>

            <p>
              Established in 2002, Firevy brings years of technology
              experience to digital products, software and business
              transformation.
            </p>
          </div>

          <div className="ap-stats-grid">
            {stats.map((stat) => (
              <div className="ap-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================
// SERVICES OVERVIEW
// =========================================

function ServicesOverview() {
  return (
    <section className="ap-services">
      <div className="ap-container">
        <SectionHeading
          eyebrow="WHAT WE DO"
          title="Technology solutions for ambitious businesses."
          description="From the first idea to the final product, we help turn complex challenges into practical digital solutions."
          centered
        />

        <div className="ap-services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                className="ap-service-card ap-reveal"
                key={service.title}
                style={{ "--ap-delay": `${index * 80}ms` }}
              >
                <div className="ap-service-top">
                  <div className="ap-icon-box">
                    <Icon size={24} />
                  </div>

                  <span className="ap-card-index">
                    0{index + 1}
                  </span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <div className="ap-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="ap-service-line" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// =========================================
// CORE VALUES
// =========================================

function CoreValues() {
  return (
    <section className="ap-values">
      <div className="ap-container">
        <SectionHeading
          eyebrow="WHAT DRIVES US"
          title="Our values shape everything we do."
          description="The principles behind our work, our relationships and the way we grow together."
          centered
        />

        <div className="ap-values-grid">
          {coreValues.map((value, index) => {
            const Icon = value.icon;

            return (
              <article
                className="ap-value-card ap-reveal"
                key={value.number}
                style={{ "--ap-delay": `${index * 80}ms` }}
              >
                <div className="ap-value-top">
                  <div className="ap-icon-box">
                    <Icon size={23} />
                  </div>

                  <span>{value.number}</span>
                </div>

                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// =========================================
// COMPANY CULTURE
// =========================================

function CompanyCulture() {
  return (
    <section className="ap-culture">
      <div className="ap-container ap-culture-grid">
        <div className="ap-culture-copy ap-reveal">
          <span className="ap-eyebrow">LIFE AT FIREVY</span>

          <h2>
            A culture built on
            <span> curiosity and creativity.</span>
          </h2>

          <p>
            We believe great work happens when talented people feel
            encouraged to share ideas, take ownership and keep learning.
          </p>

          <ul>
            <li>
              <CheckCircle2 size={19} />
              Innovation and creative thinking
            </li>

            <li>
              <CheckCircle2 size={19} />
              Collaboration and open communication
            </li>

            <li>
              <CheckCircle2 size={19} />
              Professionalism and accountability
            </li>

            <li>
              <CheckCircle2 size={19} />
              Continuous learning and growth
            </li>
          </ul>
        </div>

        <div className="ap-culture-visual ap-reveal">
          <img
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=85"
            alt="Modern creative workspace"
            loading="lazy"
          />

          <div className="ap-culture-image-overlay" />

          <div className="ap-culture-image-content">
            <span>ONE TEAM</span>

            <h3>
              Better ideas.
              <br />
              Bigger possibilities.
            </h3>
          </div>

          <div className="ap-culture-tag">
            <Users size={19} />
            People make the difference
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================
// LEADERSHIP
// =========================================

function Leadership() {
  return (
    <section className="ap-leadership">
      <div className="ap-container">
        <SectionHeading
          eyebrow="OUR LEADERSHIP"
          title="Guided by vision. Driven by innovation."
          description="Meet the leadership behind Firevy's technology journey."
          centered
        />

        <div className="ap-leaders-grid">
          {leaders.map((leader, index) => (
            <article
              className="ap-leader-card ap-reveal"
              key={leader.name}
              style={{ "--ap-delay": `${index * 120}ms` }}
            >
              <div className="ap-leader-image">
                <img
                  src={leader.image}
                  alt={`${leader.name} portrait placeholder`}
                  loading="lazy"
                />

                <span>{leader.initials}</span>
              </div>

              <div className="ap-leader-info">
                <div>
                  <h3>{leader.name}</h3>
                  <p>{leader.role}</p>
                </div>

                <ArrowUpRight size={22} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// =========================================
// RECOGNITION
// =========================================

function Recognition() {
  return (
    <section className="ap-recognition">
      <div className="ap-container">
        <div className="ap-recognition-heading ap-reveal">
          <div>
            <span className="ap-eyebrow">RECOGNITION</span>
            <h2>Built on trust. Recognised for our work.</h2>
          </div>

          <Award size={48} />
        </div>

        <div className="ap-recognition-grid">
          {recognitions.map((item, index) => (
            <div
              className="ap-recognition-item ap-reveal"
              key={item}
              style={{ "--ap-delay": `${index * 60}ms` }}
            >
              <Award size={20} />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <p className="ap-recognition-note">
          Recognition and certification details should be verified
          before publication.
        </p>
      </div>
    </section>
  );
}

// =========================================
// GLOBAL OFFICES
// =========================================

function GlobalOffices() {
  return (
    <section className="ap-offices">
      <div className="ap-container">
        <SectionHeading
          eyebrow="OUR GLOBAL PRESENCE"
          title="Local connections. Global perspective."
          description="Our listed office locations connect us with businesses and teams around the world."
          centered
        />

        <div className="ap-offices-grid">
          {offices.map((office, index) => (
            <article
              className="ap-office-card ap-reveal"
              key={office.country}
              style={{ "--ap-delay": `${index * 70}ms` }}
            >
              <div className="ap-office-icon">
                <MapPin size={22} />
              </div>

              <span>{office.label}</span>
              <h3>{office.country}</h3>
              <p>{office.address}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// =========================================
// MAIN ABOUT PAGE
// =========================================

export default function AboutPage() {
  const pageRef = useReveal();

  return (
    <main className="about-page ap-page" ref={pageRef}>
      <AboutHero />

      <AboutImageShowcase />

      <OurStory />

      <VisionMission />

      <Experience />

      <ServicesOverview />

      <OurApproach />

      <CoreValues />

      <CompanyCulture />

      <OurTeam />

      <Leadership />

      <WhyFirevy />

      <Recognition />

      <GlobalOffices />

      <Testimonials />

      <AboutCTA />

      <StudioSlider />
    </main>
  );
}
