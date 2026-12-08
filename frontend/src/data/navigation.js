export const navLinks = [
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Process", to: "/process" },
];

export const headerNavigation = [
  {
    name: "Services",
    basePath: "/services",
    items: [
      ["Custom Software", "/services/custom-software"],
      ["Web & Mobile Apps", "/services/web-mobile-apps"],
      ["Cloud & DevOps", "/services/cloud-devops"],
      ["AI & Automation", "/services/ai-automation"],
      ["Quality & Security", "/services/quality-security"],
      ["Product Engineering", "/services/product-engineering"],
    ],
  },
  {
    name: "Portfolio",
    basePath: "/portfolio",
    items: [
      ["All Case Studies", "/portfolio"],
      ["Enterprise Software", "/portfolio?category=Enterprise%20Software"],
      ["Cloud & DevOps", "/portfolio?category=Cloud%20%26%20DevOps"],
      ["AI & Data", "/portfolio?category=AI%20%26%20Data"],
      ["Web & Mobile", "/portfolio?category=Web%20%26%20Mobile"],
      ["Cybersecurity", "/portfolio?category=Cybersecurity"],
    ],
  },
  {
    name: "Resources",
    basePath: "/resources",
    items: [
      ["Insights", "/resources/insights"],
      ["Blog", "/resources/blog"],
      ["Technology Guides", "/resources/technology-guides"],
      ["FAQs", "/resources/faqs"],
    ],
  },
  {
    name: "Company",
    basePath: "/about",
    items: [
      ["Our Story", "/about"],
      ["Our Team", "/company/team"],
      ["Careers", "/company/careers"],
      ["Testimonials", "/company/testimonials"],
    ],
  },
];

export const aboutNavigation = {
  name: "About Us",
  basePath: "/about",
  alignRight: true,
  items: [
    ["About Firevy.Co", "/company/about-firevy"],
    ["CEO Message", "/company/ceo-message"],
    ["Our Team", "/company/our-team"],
    ["Events & Activities", "/company/events-activities"],
    ["Brochure", "/company/brochure"],
  ],
};
