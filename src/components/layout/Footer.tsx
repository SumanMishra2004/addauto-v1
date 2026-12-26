import Link from "next/link";
import {
<<<<<<< HEAD
  ArrowUpRight, Building2, CircuitBoard, GraduationCap,
  Handshake, Lightbulb, Mail, Microscope, Package, University, Workflow,
=======
  ArrowUpRight,
  BookOpen,
  Building2,
  CircuitBoard,
  FlaskConical,
  GraduationCap,
  Handshake,
  Lightbulb,
  Mail,
  MapPin,
  Microscope,
  Package,
  University,
>>>>>>> a2263062d6252653e955bccfbd2051805dd9686c
} from "lucide-react";
import { Brand } from "@/components/shared";
import { site } from "@/config/site";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

const companyLinks = [
<<<<<<< HEAD
  { label: "About Us",              href: "/about",        icon: Building2  },
  { label: "What We Do",            href: "/capabilities", icon: Workflow   },
  { label: "Products & Solutions",  href: "/solutions",    icon: Package    },
  { label: "Research & Development",href: "/research",     icon: Microscope },
  { label: "Partnerships",          href: "/partnerships", icon: Handshake  },
] as const;

const exploreLinks = [
  { label: "Industries",                href: "/industries",                             icon: Building2  },
  { label: "Insights",                  href: "/insights",                               icon: Lightbulb  },
  { label: "Engineering Capabilities",  href: "/capabilities",                           icon: CircuitBoard },
  { label: "Research Projects",         href: "/research/projects",                      icon: Microscope },
  { label: "Student Innovation",        href: "/research#student-innovation",            icon: GraduationCap },
  { label: "Academic Collaboration",    href: "/research#academic-collaboration",        icon: University },
  { label: "Innovation & Prototyping",  href: "/capabilities#prototyping-product-engineering", icon: Lightbulb },
] as const;

const connectLinks = [
  { label: "Contact Us",               href: "/contact",   icon: Mail        },
  { label: "Industrial Partnerships",  href: "/partnerships#industrial-partnerships", icon: Handshake },
  { label: "Project Enquiries",        href: "/contact",   icon: ArrowUpRight},
  { label: "Research Collaboration",   href: "/contact",   icon: University  },
  { label: "Careers",                  href: "/contact",   icon: Building2   },
] as const;

const footerLinkClass =
  "group flex items-center gap-2 text-sm text-charcoal-300 transition-colors hover:text-paper";
=======
  { label: "About AddAuto", href: "/about", icon: Building2 },
  { label: "What We Do", href: "/#what-we-do", icon: Lightbulb },
  { label: "Research & Innovation", href: "/research", icon: FlaskConical },
  { label: "Partnerships", href: "/partnerships", icon: Handshake },
  { label: "Contact Us", href: "/contact", icon: Mail },
] as const;

const verticalsLinks = [
  { label: "R&D and Mentorship", href: "/research", icon: Microscope },
  { label: "Project Development", href: "/capabilities", icon: CircuitBoard },
  { label: "Industry Linkage", href: "/partnerships", icon: University },
  { label: "Hardware Solutions", href: "/hardware", icon: Package },
] as const;

const researchLinks = [
  { label: "Research Programs", href: "/research", icon: FlaskConical },
  { label: "Project Showcase", href: "/research/projects", icon: BookOpen },
  { label: "Student Innovation", href: "/research#student-innovation", icon: GraduationCap },
  { label: "Insights & Articles", href: "/insights", icon: Lightbulb },
] as const;

const partnerLinks = [
  { label: "Partner With Us", href: "/contact", icon: Handshake },
  { label: "Academic Partnerships", href: "/partnerships#academic", icon: University },
  { label: "Industry Partnerships", href: "/partnerships#industry", icon: Building2 },
  { label: "Partnership Enquiry", href: "/contact", icon: ArrowUpRight },
] as const;

const footerLinkClass =
  "group flex items-center gap-2 text-sm text-muted-teal-300 transition-colors hover:text-honeydew-100";
>>>>>>> a2263062d6252653e955bccfbd2051805dd9686c

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-950 text-paper [&_:focus-visible]:outline-charcoal-200">
      {/* Main grid */}
      <div className="px-gutter pt-14 pb-10">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">

<<<<<<< HEAD
          {/* Brand */}
          <div>
            <Brand footer />
            <p className="mt-5 max-w-[32ch] font-editorial text-base leading-relaxed text-charcoal-300">
              An engineering and technology company focused on research, automation, product
              development, and practical engineering solutions.
=======
          {/* Col 1: Brand + description + social */}
          <div>
            <Brand footer />
            <p className="mt-5 max-w-[30ch] text-sm leading-relaxed text-muted-teal-400">
              Bridging student innovation, research, and industry. We empower students and researchers to turn ideas into real-world impact.
>>>>>>> a2263062d6252653e955bccfbd2051805dd9686c
            </p>

            {/* Contact detail */}
            <div className="mt-5 flex items-start gap-2 text-sm text-muted-teal-500">
              <MapPin size={13} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0" />
              <span>India</span>
            </div>
            <div className="mt-2 flex items-center gap-2 text-sm text-muted-teal-500">
              <Mail size={13} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
              <a href="mailto:info@addauto.in" className="transition-colors hover:text-honeydew-100">
                info@addauto.in
              </a>
            </div>

            {/* Social */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/addauto-technology"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AddAuto on LinkedIn"
                className="flex size-8 items-center justify-center rounded border border-charcoal-700 text-charcoal-400 transition-colors hover:border-ember-500 hover:text-paper"
              >
                <LinkedInIcon />
              </a>
              <a
                href="https://www.instagram.com/addauto.technology"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AddAuto on Instagram"
                className="flex size-8 items-center justify-center rounded border border-charcoal-700 text-charcoal-400 transition-colors hover:border-ember-500 hover:text-paper"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* Company */}
          <nav aria-label="Company links">
            <h2 className="mb-4 font-mono text-xs font-medium tracking-[0.12em] uppercase text-charcoal-500">Company</h2>
            <ul className="space-y-2.5">
              {companyLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <Link href={href} className={footerLinkClass}>
<<<<<<< HEAD
                    <Icon size={13} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-charcoal-500 transition-colors group-hover:text-charcoal-300" />
=======
                    <Icon size={13} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-muted-teal-600 transition-colors group-hover:text-muted-teal-400" />
>>>>>>> a2263062d6252653e955bccfbd2051805dd9686c
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

<<<<<<< HEAD
          {/* Explore */}
          <nav aria-label="Explore links">
            <h2 className="mb-4 font-mono text-xs font-medium tracking-[0.12em] uppercase text-charcoal-500">Explore</h2>
            <ul className="space-y-2.5">
              {exploreLinks.map(({ label, href, icon: Icon }) => (
                <li key={href + label}>
                  <Link href={href} className={footerLinkClass}>
                    <Icon size={13} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-charcoal-500 transition-colors group-hover:text-charcoal-300" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <nav aria-label="Connect links">
            <h2 className="mb-4 font-mono text-xs font-medium tracking-[0.12em] uppercase text-charcoal-500">Connect</h2>
=======
          {/* Col 3: Our Verticals + Research */}
          <div className="flex flex-col gap-8">
            <nav aria-label="Business verticals">
              <h2 className="mb-4 font-mono text-xs font-medium tracking-[0.12em] uppercase text-muted-teal-500">
                Our Verticals
              </h2>
              <ul className="space-y-2.5">
                {verticalsLinks.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <Link href={href} className={footerLinkClass}>
                      <Icon size={13} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-muted-teal-600 transition-colors group-hover:text-muted-teal-400" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Research links">
              <h2 className="mb-4 font-mono text-xs font-medium tracking-[0.12em] uppercase text-muted-teal-500">
                Research
              </h2>
              <ul className="space-y-2.5">
                {researchLinks.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <Link href={href} className={footerLinkClass}>
                      <Icon size={13} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-muted-teal-600 transition-colors group-hover:text-muted-teal-400" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Col 4: Partnerships */}
          <nav aria-label="Partnership links">
            <h2 className="mb-4 font-mono text-xs font-medium tracking-[0.12em] uppercase text-muted-teal-500">
              Partnerships
            </h2>
>>>>>>> a2263062d6252653e955bccfbd2051805dd9686c
            <ul className="space-y-2.5">
              {partnerLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <Link href={href} className={footerLinkClass}>
<<<<<<< HEAD
                    <Icon size={13} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-charcoal-500 transition-colors group-hover:text-charcoal-300" />
=======
                    <Icon size={13} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-muted-teal-600 transition-colors group-hover:text-muted-teal-400" />
>>>>>>> a2263062d6252653e955bccfbd2051805dd9686c
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="mx-gutter border-t border-charcoal-800" />

      <div className="flex flex-col gap-3 px-gutter py-5 text-xs text-charcoal-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {site.name}. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/legal/privacy-policy" className="transition-colors hover:text-paper">Privacy Policy</Link>
          <Link href="/legal/terms" className="transition-colors hover:text-paper">Terms &amp; Conditions</Link>
        </div>
<<<<<<< HEAD
        <p className="font-mono tracking-[0.06em] text-charcoal-600 sm:text-right">
          Engineering Innovation. Enabling Progress.
=======
        <p className="font-mono tracking-[0.06em] text-muted-teal-600 sm:text-right">
          Bridging Innovation, Research &amp; Industry.
>>>>>>> a2263062d6252653e955bccfbd2051805dd9686c
        </p>
      </div>
    </footer>
  );
}
