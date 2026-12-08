import {
  Bot,
  BrainCircuit,
  Building2,
  CircuitBoard,
  Cog,
  Factory,
  FlaskConical,
  FolderKanban,
  FolderOpen,
  GraduationCap,
  Handshake,
  HeartPulse,
  House,
  Layers3,
  Lightbulb,
  Mail,
  Microscope,
  Network,
  Package,
  RadioTower,
  Settings2,
  Sprout,
  University,
  Workflow,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  description?: string;
}

export interface NavGroup {
  label: string;
  href: string;
  icon: LucideIcon;
  dropdown?: {
    heading: string;
    description: string;
    items: NavItem[];
  };
}

export const navGroups: NavGroup[] = [
  {
    label: "Home",
    href: "/",
    icon: House,
  },
  {
    label: "About Us",
    href: "/about",
    icon: Building2,
  },
  {
    label: "Capabilities",
    href: "/capabilities",
    icon: Workflow,
    dropdown: {
      heading: "Engineering Capabilities",
      description: "The engineering disciplines and technologies AddAuto works across.",
      items: [
        { label: "Engineering Capabilities",        href: "/capabilities", icon: Cog,          description: "Core engineering design, analysis and system development." },
        { label: "Automation & Control Systems",    href: "/capabilities#automation-control-systems", icon: Settings2,    description: "PLC, SCADA and industrial control system engineering." },
        { label: "Embedded Systems & Electronics",  href: "/capabilities#embedded-systems-electronics", icon: CircuitBoard, description: "Firmware, PCB design and embedded hardware development." },
        { label: "IoT & Connected Systems",         href: "/capabilities#iot-connected-systems", icon: Network,      description: "Device connectivity, data pipelines and cloud integration." },
        { label: "Robotics & Intelligent Systems",  href: "/capabilities#robotics-intelligent-systems", icon: Bot,          description: "Robotic platforms, motion control and intelligent actuation." },
        { label: "Software & AI Integration",       href: "/capabilities#software-ai-integration", icon: BrainCircuit, description: "AI-assisted engineering tools and software integration." },
        { label: "Prototyping & Product Engineering", href: "/capabilities#prototyping-product-engineering", icon: Wrench,     description: "Rapid prototyping, iteration and product realisation." },
      ],
    },
  },
  {
    label: "Industries",
    href: "/industries",
    icon: Factory,
    dropdown: {
      heading: "Industries We Serve",
      description: "Application domains where AddAuto's technology creates impact.",
      items: [
        { label: "Industrial Manufacturing",   href: "/industries/industrial-manufacturing", icon: Factory,    description: "Automation and control for manufacturing operations." },
        { label: "Agriculture & Smart Farming", href: "/industries/agriculture-smart-farming", icon: Sprout,    description: "IoT sensors and automation for precision agriculture." },
        { label: "Healthcare Technology",      href: "/industries/healthcare-technology", icon: HeartPulse, description: "Embedded and connected systems for healthcare devices." },
        { label: "Smart Infrastructure",       href: "/industries/smart-infrastructure", icon: Building2,  description: "Monitoring and control for buildings and infrastructure." },
        { label: "Robotics & Automation",      href: "/industries/robotics-automation", icon: Bot,        description: "Autonomous systems for industrial and service sectors." },
        { label: "Connected Devices",          href: "/industries/connected-devices", icon: RadioTower, description: "End-to-end connected product development and integration." },
      ],
    },
  },
  {
    label: "Solutions",
    href: "/solutions",
    icon: Layers3,
    dropdown: {
      heading: "Products & Solutions",
      description: "What AddAuto has built — products, projects and demonstrations.",
      items: [
        { label: "Products & Solutions",       href: "/solutions",  icon: Package,      description: "Hardware products and engineered technology solutions." },
        { label: "Engineering Projects",       href: "/research/projects",  icon: FolderKanban, description: "Applied engineering projects delivered for real use cases." },
        { label: "Prototypes & Demonstrations", href: "/solutions", icon: FlaskConical, description: "Proof-of-concept builds and technology demonstrations." },
      ],
    },
  },
  {
    label: "Research & Development",
    href: "/research",
    icon: Microscope,
    dropdown: {
      heading: "Research & Development",
      description: "Applied R&D, student innovation and academic collaboration.",
      items: [
        { label: "Research & Development",       href: "/research", icon: Microscope,   description: "Ongoing applied research across engineering domains." },
        { label: "Research Projects",            href: "/research/projects",  icon: FolderOpen,   description: "Published and in-progress research project portfolio." },
        { label: "Student Innovation",           href: "/research#student-innovation", icon: GraduationCap, description: "Student-led projects and innovation programmes." },
        { label: "Academic Collaboration",       href: "/research#academic-collaboration", icon: University,   description: "Joint research with universities and academic institutions." },
        { label: "Research & Innovation Process", href: "/research#research-methodology", icon: Lightbulb,   description: "How AddAuto structures discovery, testing and validation." },
      ],
    },
  },
  {
    label: "Partnerships",
    href: "/partnerships",
    icon: Handshake,
  },
];

export const ctaNav: NavItem = {
  label: "Contact Us",
  href: "/contact",
  icon: Mail,
};
