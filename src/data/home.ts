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


interface Preview {
  slug: string;
  title: string;
  description: string;
}

interface ListingImage {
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
