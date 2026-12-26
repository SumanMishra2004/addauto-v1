// ─── Four Core Verticals ───────────────────────────────────────────────────

export interface Vertical {
  number: string;
  title: string;
  tagline: string;
  description: string;
  points: string[];
  image: string;
  imageAlt: string;
  href: string;
}

export const verticals: Vertical[] = [
  {
    number: "01",
    title: "R&D and Mentorship",
    tagline: "Research Guidance & Technical Mentorship",
    description:
      "We guide students and researchers through every stage of the research lifecycle — from defining a problem to publishing findings and protecting intellectual property.",
    points: [
      "Research guidance",
      "Journal & conference publications",
      "IP awareness",
      "Technical mentorship",
      "Innovation support",
    ],
    image: "lab",
    imageAlt: "Student researchers working with electronic instruments in a university lab",
    href: "/research",
  },
  {
    number: "02",
    title: "Project Development",
    tagline: "Engineering Projects & Prototyping",
    description:
      "From concept to working prototype, we support engineering projects across IoT, AI/ML, robotics, and embedded systems — turning academic ideas into functional solutions.",
    points: [
      "Academic & engineering projects",
      "IoT and AI/ML",
      "Robotics",
      "Hardware-software integration",
      "Product realization",
    ],
    image: "sensor-prototype",
    imageAlt: "An electronics prototype with sensor modules and microcontroller on a workbench",
    href: "/capabilities",
  },
  {
    number: "03",
    title: "Industry Linkage",
    tagline: "University–Industry Collaboration",
    description:
      "We bridge the gap between academic innovation and real industry needs — connecting student projects with industry mentors, showcasing innovations, and building lasting partnerships.",
    points: [
      "University-industry collaboration",
      "Industry mentorship",
      "Project showcasing",
      "Partnership development",
      "Student-industry connections",
    ],
    image: "unsplash-factory",
    imageAlt: "An industrial facility representing the bridge between academic innovation and industry",
    href: "/partnerships",
  },
  {
    number: "04",
    title: "Hardware Solutions",
    tagline: "Components, Boards & Prototyping Equipment",
    description:
      "Access the electronic components, development boards, sensors, IoT modules, and robotics parts needed to build and test real engineering projects.",
    points: [
      "Electronic components",
      "Development boards",
      "Sensors & IoT modules",
      "Robotics components",
      "Prototyping equipment",
    ],
    image: "development-boards",
    imageAlt: "Development boards, sensors, and electronic modules arranged for a hardware project",
    href: "/hardware",
  },
];

// ─── Innovation Journey ────────────────────────────────────────────────────

export const journeySteps = [
  {
    number: "01",
    title: "Discover",
    description: "Identify ideas, research gaps, and engineering opportunities worth pursuing.",
  },
  {
    number: "02",
    title: "Research",
    description: "Explore the problem space, run experiments, and validate technical approaches.",
  },
  {
    number: "03",
    title: "Develop",
    description: "Build projects, prototypes, and hardware-software integrations.",
  },
  {
    number: "04",
    title: "Connect",
    description: "Engage with academic institutions, industry mentors, and collaborative partners.",
  },
  {
    number: "05",
    title: "Realize",
    description: "Refine innovations into practical, deployable products and solutions.",
  },
] as const;

// ─── Partner Categories ───────────────────────────────────────────────────

export interface PartnerPlaceholder {
  id: string;
  name: string;
  description: string;
}

export interface PartnerCategory {
  id: string;
  label: string;
  description: string;
  partners: PartnerPlaceholder[];
}

export const partnerCategories: PartnerCategory[] = [
  {
    id: "academic",
    label: "Academic Partners",
    description: "Universities and educational institutions collaborating on research and student innovation programs.",
    partners: [
      { id: "ap-1", name: "University Partner", description: "Academic institution — details to be confirmed" },
      { id: "ap-2", name: "Engineering College", description: "Academic institution — details to be confirmed" },
      { id: "ap-3", name: "Research University", description: "Academic institution — details to be confirmed" },
    ],
  },
  {
    id: "research",
    label: "Research & Innovation Partners",
    description: "Research organizations and innovation hubs advancing applied technology.",
    partners: [
      { id: "rp-1", name: "Research Institute", description: "Research organization — details to be confirmed" },
      { id: "rp-2", name: "Innovation Hub", description: "Innovation partner — details to be confirmed" },
    ],
  },
  {
    id: "industry",
    label: "Industry & Technology Partners",
    description: "Technology companies and industry organizations engaging with student innovations.",
    partners: [
      { id: "ip-1", name: "Technology Company", description: "Industry partner — details to be confirmed" },
      { id: "ip-2", name: "Engineering Firm", description: "Industry partner — details to be confirmed" },
      { id: "ip-3", name: "Technology Partner", description: "Industry partner — details to be confirmed" },
    ],
  },
  {
    id: "ecosystem",
    label: "Ecosystem Partners",
    description: "Organizations supporting the broader innovation ecosystem for students and researchers.",
    partners: [
      { id: "ep-1", name: "Startup Incubator", description: "Ecosystem partner — details to be confirmed" },
      { id: "ep-2", name: "Innovation Network", description: "Ecosystem partner — details to be confirmed" },
    ],
  },
];

// ─── Research Showcase ───────────────────────────────────────────────────

export interface ShowcaseItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tag: string;
}

export const showcaseItems: ShowcaseItem[] = [
  {
    id: "s1",
    category: "IoT & Embedded Systems",
    title: "Smart Sensor Network for Environmental Monitoring",
    description:
      "A student-led project developing distributed IoT sensor nodes for real-time environmental data collection and analysis.",
    image: "sensors",
    imageAlt: "IoT sensor modules and microcontrollers on a development board",
    tag: "Demonstration content",
  },
  {
    id: "s2",
    category: "Robotics & AI",
    title: "Autonomous Navigation Prototype",
    description:
      "An embedded systems project integrating camera-based perception with motor control for indoor navigation.",
    image: "embedded-systems",
    imageAlt: "Embedded system board with connected components for a robotics prototype",
    tag: "Demonstration content",
  },
  {
    id: "s3",
    category: "Research Publication",
    title: "AI/ML for Predictive Maintenance in Industrial Systems",
    description:
      "Applied research exploring machine learning models for detecting anomalies in industrial equipment sensor data.",
    image: "automation",
    imageAlt: "Industrial automation equipment in a manufacturing environment",
    tag: "Demonstration content",
  },
];

// ─── Hardware & Research (legacy, kept for other pages) ──────────────────

export interface Preview {
  slug: string;
  title: string;
  description: string;
}

export interface ListingImage {
  src: string;
  alt: string;
}

export interface HardwareProduct extends Preview {
  image: ListingImage;
  category: string;
  href: string;
  price?: { amount: number; currency: string };
  availability?: string;
}

export interface ResearchProject extends Preview {
  image: ListingImage;
  category: string;
  href: string;
  status?: string;
}

export const featuredProducts: readonly HardwareProduct[] = [];
export const featuredProjects: readonly ResearchProject[] = [];

export const hardwareCategories: Preview[] = [
  { slug: "development-boards", title: "Development Boards", description: "Build and test embedded applications on ready-to-use development platforms." },
  { slug: "microcontrollers", title: "Microcontrollers", description: "Select controllers for sensing, control, and low-power embedded applications." },
  { slug: "sensors", title: "Sensors & Modules", description: "Measure signals and conditions such as motion, distance, and temperature." },
  { slug: "communications", title: "Communication Modules", description: "Connect devices over wired interfaces and wireless networks." },
  { slug: "embedded-systems", title: "Embedded Systems", description: "Integrate dedicated compute and control into a device or prototype." },
  { slug: "automation", title: "Automation Components", description: "Explore switching, actuation, and control for automation projects." },
];

export const researchAreas: Preview[] = [
  { slug: "embedded", title: "Embedded Systems", description: "Integrating firmware and electronics into devices designed for a specific use." },
  { slug: "industrial", title: "Industrial Automation", description: "Exploring ways to sense, control, and automate physical processes." },
  { slug: "connected", title: "Connected Devices & Sensors", description: "Capturing real-world signals and making that data available to other systems." },
];

// ─── Contact ─────────────────────────────────────────────────────────────

export const topics = {
  hardware: "Hardware & Components",
  research: "Research & Development",
  student: "Student Collaboration",
  product: "Product Development",
  partner: "Business Partnership",
} as const;

export type Topic = keyof typeof topics;

export function contactHref(topic: Topic, fromSubpage = false) {
  return `${fromSubpage ? "/" : ""}#contact-${topic}`;
}

// ─── Legacy capabilities / stages (kept for other pages) ─────────────────

interface Capability {
  title: string;
  description: string;
  points: string[];
}

export const capabilities: Capability[] = [
  {
    title: "Hardware & Electronics",
    description: "Bring boards, sensors, and embedded electronics together into working systems.",
    points: ["Hardware modules", "Electronics development", "Embedded systems", "Component integration"],
  },
  {
    title: "Automation Engineering",
    description: "Design control systems and practical automation around the way equipment and people work.",
    points: ["Controls", "Automation solutions", "Engineering workflows"],
  },
  {
    title: "Research & Development",
    description: "Test engineering assumptions, build prototypes, and validate technology through applied research.",
    points: ["Experimentation", "Prototyping", "Validation"],
  },
  {
    title: "Product Engineering",
    description: "Develop concepts into hardware products with attention to integration, performance, and practical use.",
    points: ["Product concepts", "Hardware development", "Optimisation"],
  },
  {
    title: "Technical Ecosystem",
    description: "Connect component sourcing and engineering resources with the teams who need them.",
    points: ["Module procurement", "Hardware sourcing", "Technical collaboration"],
  },
];

export const stages = [
  ["Understand", "Identify the real-world problem and engineering requirements."],
  ["Design", "Develop the technical concept and solution architecture."],
  ["Develop", "Build, integrate and validate the engineering solution."],
  ["Deliver", "Refine and implement a practical working outcome."],
] as const;
