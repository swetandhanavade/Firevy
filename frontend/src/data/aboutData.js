/**
 * Structured content for the Firevy About Us page (/about).
 *
 * Verified Firevy statements are sourced from existing site copy.
 * Sections without existing repo assets (company history specifics, team roster,
 * and client testimonials) use clearly marked editable placeholders.
 */

export const heroPrinciples = [
  { number: "01", label: "Curiosity first" },
  { number: "02", label: "Clarity always" },
  { number: "03", label: "Progress together" },
];

export const storyContent = {
  eyebrow: "OUR STORY",
  titleStart: "Purpose-driven",
  titleAccent: "digital engineering.",
  lead: "We turn ambitious ideas into useful digital products, thoughtful software and technology that moves businesses forward.",
  paragraphs: [
    "Firevy is built around people-first engineering: thoughtful teams focused on practical outcomes rather than unnecessary complexity.",
    "Editable Placeholder — Company Story: Add your founding story, when Firevy started, and the core mission guiding your studio today.",
  ],
  visionHeading: "Our vision",
  visionText:
    "Editable Placeholder — Studio Vision: Share where Firevy is heading, the partnerships you value most, and the long-term impact you aim to create across locations and time zones.",
  notes: [
    {
      label: "FOCUS",
      value: "Thoughtful software & digital experiences",
    },
    {
      label: "COLLABORATION",
      value: "Working with teams across locations and time zones",
    },
    {
      label: "ORIGIN & MILESTONES",
      value: "Editable placeholder — add verified studio history",
    },
  ],
};

export const approachSteps = [
  {
    number: "01",
    title: "Understanding the problem",
    summary:
      "We listen, ask the right questions, and start with the people who use the product every day.",
    detail:
      "Before writing code or designing screens, we take time to understand your business goals, user workflows, and real constraints so we solve the right problem.",
    focus: "Discovery & Alignment",
  },
  {
    number: "02",
    title: "Planning the right solution",
    summary:
      "We shape the scope, priorities, and technical direction before we build.",
    detail:
      "Every technical decision is grounded in clarity—choosing dependable architecture and realistic milestones without unnecessary complexity.",
    focus: "Architecture & Roadmap",
  },
  {
    number: "03",
    title: "Designing meaningful experiences",
    summary:
      "Intuitive digital experiences designed around clarity, usability, and real-world needs.",
    detail:
      "We combine creative thinking and structured design systems to create interfaces that feel natural, approachable, and effortless to navigate.",
    focus: "UX & Visual Craft",
  },
  {
    number: "04",
    title: "Building dependable digital products",
    summary:
      "Our team turns the plan into useful, polished, and reliable software.",
    detail:
      "With clean engineering, thoughtful testing, and security reviews built into every release, we ship digital products ready for real-world use.",
    focus: "Engineering & Quality",
  },
  {
    number: "05",
    title: "Continuous improvement",
    summary:
      "We support your launch, learn from real use, and keep improving.",
    detail:
      "Launch is the start of the product lifecycle. We stay engaged to refine performance, adapt to feedback, and help your platform grow.",
    focus: "Support & Evolution",
  },
];

/**
 * Editable team roster.
 * Replace `name`, `role`, `bio`, and `imageUrl` with verified Firevy team members
 * and portrait paths (e.g., `/team/member-1.jpg`).
 */
export const teamMembers = [
  {
    id: "member-01",
    initials: "01",
    name: "Team Member Name (Placeholder)",
    role: "Designation / Leadership Role",
    bio: "Editable placeholder — add a short note on craft, discipline, or engineering focus.",
    imageUrl: "",
    isPlaceholder: true,
  },
  {
    id: "member-02",
    initials: "02",
    name: "Team Member Name (Placeholder)",
    role: "Designation / Product Design",
    bio: "Editable placeholder — add a short note on design thinking and user experience.",
    imageUrl: "",
    isPlaceholder: true,
  },
  {
    id: "member-03",
    initials: "03",
    name: "Team Member Name (Placeholder)",
    role: "Designation / Software Engineering",
    bio: "Editable placeholder — add a short note on architecture, cloud, or product delivery.",
    imageUrl: "",
    isPlaceholder: true,
  },
  {
    id: "member-04",
    initials: "04",
    name: "Team Member Name (Placeholder)",
    role: "Designation / Quality & Strategy",
    bio: "Editable placeholder — add a short note on testing, collaboration, or delivery.",
    imageUrl: "",
    isPlaceholder: true,
  },
];

export const whyChooseItems = [
  {
    number: "01",
    title: "Creative thinking",
    desc: "We look past surface assumptions to shape fresh, considered digital experiences tailored to how people actually work.",
  },
  {
    number: "02",
    title: "Dependable engineering",
    desc: "Clean architecture, thoughtful testing, and security practices built into every release so your software stays reliable as it grows.",
  },
  {
    number: "03",
    title: "Client collaboration",
    desc: "Transparent communication and focused teamwork across locations and time zones—working alongside you, not at a distance.",
  },
  {
    number: "04",
    title: "Practical digital solutions",
    desc: "No unnecessary complexity and no technology for technology's sake—just purposeful software designed to move your business forward.",
  },
];

/**
 * Editable testimonials list.
 * Replace with verified client quotes, names, and company details when available.
 */
export const testimonials = [
  {
    id: "t-1",
    quote:
      "Editable testimonial placeholder — replace this entry with verified client feedback describing how Firevy partnered with your team and delivered practical outcomes.",
    author: "Client Name (Placeholder)",
    role: "Role & Company Name (Placeholder)",
    projectTag: "Custom Software",
    isPlaceholder: true,
  },
  {
    id: "t-2",
    quote:
      "Editable testimonial placeholder — add a second verified client review highlighting collaboration, design clarity, and dependable engineering.",
    author: "Client Name (Placeholder)",
    role: "Role & Company Name (Placeholder)",
    projectTag: "Web & Mobile Apps",
    isPlaceholder: true,
  },
];
