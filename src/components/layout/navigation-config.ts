import {
  BookOpen,
  Building2,
  Cpu,
  FlaskConical,
  Handshake,
  Home,
  Info,
  Mail,
  Microscope,
  Package,
  Users,
  Wrench,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  description?: string;
}

export interface NavGroup {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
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
    icon: Home,
  },
  {
    label: "About",
    href: "/about",
    icon: Info,
  },
  {
    label: "What We Do",
    href: "/#what-we-do",
    icon: Wrench,
    dropdown: {
      heading: "Our Four Verticals",
      description: "Everything needed to support the full innovation journey.",
      items: [
        { label: "R&D and Mentorship", href: "/research", icon: FlaskConical, description: "Research guidance, publications, IP awareness, and technical mentorship." },
        { label: "Project Development", href: "/capabilities", icon: Cpu, description: "IoT, AI/ML, robotics, embedded systems, and product realization." },
        { label: "Industry Linkage", href: "/partnerships", icon: Building2, description: "University-industry collaboration and project showcasing." },
        { label: "Hardware Solutions", href: "/hardware", icon: Package, description: "Components, development boards, sensors, and IoT modules." },
      ],
    },
  },
  {
    label: "Research & Innovation",
    href: "/research",
    icon: Microscope,
    dropdown: {
      heading: "Research & Innovation",
      description: "Discover AddAuto's research programs, mentorship, and innovation support.",
      items: [
        { label: "Research Programs", href: "/research", icon: FlaskConical, description: "Structured research guidance for students and emerging engineers." },
        { label: "Project Showcase", href: "/research/projects", icon: BookOpen, description: "Browse student and research projects developed with AddAuto." },
        { label: "Insights & Articles", href: "/insights", icon: BookOpen, description: "Technical articles, research updates, and innovation news." },
      ],
    },
  },
  {
    label: "Partnerships",
    href: "/partnerships",
    icon: Handshake,
    dropdown: {
      heading: "Partnerships",
      description: "Collaborate with AddAuto as an institution, industry, or ecosystem partner.",
      items: [
        { label: "Academic Partnerships", href: "/partnerships#academic", icon: Users, description: "University and institutional collaboration programs." },
        { label: "Industry Partnerships", href: "/partnerships#industry", icon: Building2, description: "Connect student innovations with real industry opportunities." },
        { label: "Partner With Us", href: "/contact", icon: Handshake, description: "Explore how to become an AddAuto partner." },
      ],
    },
  },
];

export const ctaNav: NavItem = {
  label: "Collaborate With Us",
  href: "/contact",
  icon: Mail,
};
