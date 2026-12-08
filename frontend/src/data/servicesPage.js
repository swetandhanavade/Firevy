/**
 * Content for the Shape-inspired Firevy services page (/services).
 *
 * Groups mirror the reference layout: an oversized group name, a short
 * description, then a numbered list of services. Every row resolves to a
 * detail view at /services/:slug (existing services keep their own page).
 */

export const servicesPageHero = {
  label: "Services",
  titleLines: ["We’re a digital", "product studio", "with range"],
  lead: "We bring thoughtful design and dependable engineering to ambitious teams — and deliver work you can stand behind.",
};

export const expertiseGroups = [
  {
    id: "design",
    name: "Design",
    desc: "Designers working in-house with engineers, shaping products people actually want to use.",
    items: [
      {
        slug: "product-ux-design",
        title: "Product & UX Design",
        desc: "Research-led product design that turns a complex problem into an interface people can move through without thinking.",
        tags: ["Discovery", "Wireframes", "Prototyping"],
        highlights: [
          "User research, journey mapping and clearly framed problems",
          "Interactive prototypes tested before a line of code is written",
          "Design decisions documented so engineering can build with confidence",
        ],
      },
      {
        slug: "ui-design-systems",
        title: "UI & Design Systems",
        desc: "Interface design and component systems that stay consistent as your product and your team grow.",
        tags: ["Interface design", "Component libraries", "Tokens"],
        highlights: [
          "Token-based colour, type and spacing foundations",
          "Reusable component libraries with real usage guidance",
          "Accessibility baked into states, focus and contrast",
        ],
      },
      {
        slug: "brand-identity",
        title: "Brand Identity",
        desc: "Visual identities built for digital products first, with the type, colour and voice to hold up everywhere else.",
        tags: ["Identity", "Type & colour", "Art direction"],
        highlights: [
          "Logo systems that work small, large and in motion",
          "Typography and colour systems ready for product use",
          "Guidelines your own team can apply without us",
        ],
      },
      {
        slug: "product-strategy",
        title: "Product Strategy",
        desc: "The thinking before the build: what to make, who it serves and how you will know it worked.",
        tags: ["Roadmapping", "MVP scoping", "Validation"],
        highlights: [
          "Opportunity mapping against real business constraints",
          "A scoped first release with measurable outcomes",
          "Clear sequencing so effort lands where it pays back",
        ],
      },
    ],
  },
  {
    id: "develop",
    name: "Develop",
    desc: "Engineering to a high standard, matched to the latest industry requirements.",
    items: [
      {
        slug: "custom-software",
        title: "Custom Software",
        desc: "Purpose-built software that simplifies complex workflows and helps your business move faster.",
        tags: ["Web platforms", "Enterprise apps", "SaaS products"],
        highlights: [
          "Tailored architecture aligned with your business workflows",
          "Clean, maintainable codebases designed for long-term scale",
          "Seamless integration with existing tools and third-party APIs",
        ],
      },
      {
        slug: "web-mobile-apps",
        title: "Web & Mobile Apps",
        desc: "Intuitive digital experiences designed around the people who use them every day.",
        tags: ["Web development", "Mobile apps", "UI/UX design"],
        highlights: [
          "Responsive web interfaces and cross-platform mobile apps",
          "User-first interaction design and accessible component systems",
          "Fast load times and smooth real-world performance",
        ],
      },
      {
        slug: "cloud-devops",
        title: "Cloud & DevOps",
        desc: "Secure, scalable infrastructure that keeps your products reliable as your business grows.",
        tags: ["Cloud migration", "DevOps", "Integrations"],
        highlights: [
          "Automated CI/CD pipelines for confident, repeatable releases",
          "Resilient cloud infrastructure with monitoring and observability",
          "Zero-downtime migrations and cost-conscious scaling",
        ],
      },
      {
        slug: "ai-automation",
        title: "AI & Automation",
        desc: "Practical intelligent features and automation that make everyday work more efficient.",
        tags: ["AI solutions", "Workflow automation", "Data insights"],
        highlights: [
          "Applied AI copilots, search, and smart document processing",
          "Automated operational workflows that eliminate repetitive tasks",
          "Actionable reporting and decision-support dashboards",
        ],
      },
      {
        slug: "product-engineering",
        title: "Product Engineering",
        desc: "From first concept to launch and beyond, get a focused team for your product journey.",
        tags: ["Product strategy", "MVP development", "Ongoing support"],
        highlights: [
          "Rapid discovery and MVP validation with clear milestones",
          "Dedicated cross-functional engineering and design collaboration",
          "Continuous post-launch iteration based on user feedback",
        ],
      },
    ],
  },
  {
    id: "support",
    name: "Support",
    desc: "Lean on our in-house team for quality, security and everything that happens after launch.",
    items: [
      {
        slug: "quality-security",
        title: "Quality & Security",
        desc: "Build confidence into every release with thoughtful testing and security practices.",
        tags: ["QA engineering", "Security reviews", "Performance"],
        highlights: [
          "End-to-end automated testing and regression protection",
          "Security-first code reviews, access controls, and hardening",
          "Performance auditing and reliability benchmarking",
        ],
      },
      {
        slug: "technical-seo",
        title: "Technical SEO",
        desc: "The structural work that helps search engines understand your product and the people find it.",
        tags: ["Crawlability", "Structured data", "Core Web Vitals"],
        highlights: [
          "Technical audits covering crawl, index and rendering",
          "Structured data and clean information architecture",
          "Core Web Vitals tuning with real measurement",
        ],
      },
      {
        slug: "performance-audits",
        title: "Performance Audits",
        desc: "A clear read on where your product is slow, why it is slow and what to fix first.",
        tags: ["Profiling", "Bundle review", "Benchmarks"],
        highlights: [
          "Real-device profiling rather than lab numbers alone",
          "Prioritised fixes ranked by user impact",
          "Before-and-after benchmarks you can share internally",
        ],
      },
      {
        slug: "ongoing-support",
        title: "Ongoing Support",
        desc: "A dependable team on hand for improvements, fixes and the roadmap items that never quite fit.",
        tags: ["Retained support", "Iteration", "Monitoring"],
        highlights: [
          "Monthly capacity for improvements and small builds",
          "Monitoring, alerting and incident response",
          "A shared backlog you can see and reprioritise",
        ],
      },
    ],
  },
];

export const studioPosts = [
  {
    slug: "insights",
    title: "How to write a product brief that actually gets built",
    excerpt:
      "A practical template for turning a fuzzy idea into a scope your team can genuinely ship.",
    read: "8 min read",
    tag: "Strategy",
    tone: "blue",
    initials: "PB",
  },
  {
    slug: "insights",
    title: "Design systems that survive their second year",
    excerpt:
      "Why tokens, naming and governance matter far more than the component library itself.",
    read: "6 min read",
    tag: "Design",
    tone: "mint",
    initials: "DS",
  },
  {
    slug: "insights",
    title: "Custom software or off-the-shelf? A fair comparison",
    excerpt:
      "A clear-eyed way to decide where engineering time actually pays back for your business.",
    read: "5 min read",
    tag: "Engineering",
    tone: "lavender",
    initials: "CS",
  },
  {
    slug: "insights",
    title: "What good technical SEO looks like after launch",
    excerpt:
      "Speed, structure and content hygiene — the unglamorous work that quietly compounds.",
    read: "4 min read",
    tag: "Support",
    tone: "sand",
    initials: "SE",
  },
];

export const servicesPageCta = {
  eyebrow: "Do you like what you see?",
  titleLines: ["Let’s build", "what’s next"],
  action: { label: "Start a project", to: "/contact" },
};

/** Flattened lookup used by the /services/:slug detail view. */
export const expertiseIndex = expertiseGroups.reduce((acc, group) => {
  group.items.forEach((item) => {
    acc[item.slug] = { ...item, group: group.name };
  });
  return acc;
}, {});
