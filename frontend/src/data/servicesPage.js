/** Content for the Firevy services page and its data-driven detail views. */

export const servicesPageHero = {
  label: "Services",
  titleLines: ["Digital solutions", "that move your", "business forward."],
  lead: "We offer comprehensive services to develop digital solutions & manage complete product lifecycle.",
};

export const expertiseGroups = [
  {
    id: "services",
    name: "Our Services.",
    desc: "We've robust work history with diverse business services.",
    items: [
      {
        slug: "web-development",
        title: "Web Development",
        desc: "We offer a broad spectrum of web development services to fully tap into the capabilities offered by modern web technologies.",
      },
      {
        slug: "mobile-app-development",
        title: "Mobile App Development",
        desc: "End-to-end mobile apps development, from business analysis, design to testing and deployment or online market publication.",
      },
      {
        slug: "ui-ux-design",
        title: "UI/UX Design",
        desc: "Comprehensive UI/UX services that include idea to the wireframes, web and mobile app design, consulting, and branding using the latest tools and technologies.",
      },
      {
        slug: "product-development",
        title: "Product Development",
        desc: "Full-spectrum product development ideation to deployment. Product consultation, Product enhancement, MVP (Minimum Viable Product) and support services with an NDA.",
      },
      {
        slug: "software-testing",
        title: "Software Testing",
        desc: "Quality Assurance (QA) and software testing services ensuring top-notch stability, automated validation, and zero-defect performance.",
      },
      {
        slug: "hire-dedicated-developers",
        title: "Hire Dedicated Developers",
        desc: "Hire a dedicated developer team to scale your tech capabilities with flexible engagement models and proven senior engineers.",
      },
      {
        slug: "api-integration-development",
        title: "API Integration & Development",
        desc: "Integrate third-party APIs and build robust custom microservices for seamless enterprise interoperability and data sync.",
      },
      {
        slug: "cloud-development",
        title: "Cloud Development",
        desc: "Cloud development and infrastructure management on AWS, Azure, and Google Cloud with high availability architectures.",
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
