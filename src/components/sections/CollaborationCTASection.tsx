import Link from "next/link";
import { ArrowRight, Building2, GraduationCap, Handshake } from "lucide-react";
import { Button } from "@/components/ui/button";

const entryPoints = [
  {
    icon: GraduationCap,
    audience: "Students & Researchers",
    description: "Get mentorship, develop projects, publish research, and connect with industry.",
    cta: "Explore opportunities",
    href: "/research",
    contactTopic: "student",
  },
  {
    icon: Building2,
    audience: "Institutions",
    description: "Partner with AddAuto to bring research programs, mentorship, and project showcasing to your campus.",
    cta: "Discuss collaboration",
    href: "/partnerships#academic",
    contactTopic: "partner",
  },
  {
    icon: Handshake,
    audience: "Industries",
    description: "Connect with emerging student talent, co-develop solutions, and sponsor real innovation.",
    cta: "Build a partnership",
    href: "/partnerships#industry",
    contactTopic: "partner",
  },
] as const;

export function CollaborationCTASection() {
  return (
    <section
      id="collaborate"
      className="relative isolate overflow-hidden bg-muted-teal-950 px-gutter py-16 text-paper md:py-24 [&_:focus-visible]:outline-honeydew-200"
    >
      {/* Background circuit traces */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/hero-circuit-traces.svg')] bg-size-[380px_290px] bg-top bg-repeat opacity-[0.05]"
      />

      {/* Decorative geometric element */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[8%] -z-10 hidden -translate-y-1/2 opacity-20 xl:block"
      >
        <div className="grid size-64 rotate-12 place-items-center rounded-[30%] border border-muted-teal-600">
          <div className="grid size-3/4 place-items-center rounded-[30%] border border-muted-teal-700">
            <div className="size-1/2 rounded-[30%] border border-muted-teal-800" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-screen-xl">

        {/* Header */}
        <div className="max-w-[52ch]">
          <p className="flex items-center gap-3 font-mono text-[0.65rem] font-medium tracking-[0.18em] text-muted-teal-400">
            <span className="h-px w-6 shrink-0 bg-muted-teal-600" aria-hidden="true" />
            06 / COLLABORATE
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] text-balance text-paper lg:text-5xl">
            Let's Build Something<br className="hidden sm:block" /> Meaningful Together.
          </h2>
          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-muted-teal-300">
            Whether you are a student, researcher, academic institution, or industry organization, AddAuto welcomes opportunities to collaborate, innovate, and create real-world impact.
          </p>
        </div>

        {/* Entry point cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3 md:mt-12 md:gap-5">
          {entryPoints.map(({ icon: Icon, audience, description, cta, href }) => (
            <Link
              key={audience}
              href={href}
              className="group flex flex-col gap-4 rounded-sm border border-muted-teal-800 bg-muted-teal-900/60 p-6 transition-all hover:border-muted-teal-600 hover:bg-muted-teal-900 md:p-7"
            >
              <div className="flex size-10 items-center justify-center rounded-sm border border-muted-teal-700 bg-muted-teal-800 transition-colors group-hover:border-brick-ember-600 group-hover:bg-brick-ember-600/10">
                <Icon size={18} strokeWidth={1.5} aria-hidden="true" className="text-muted-teal-400 transition-colors group-hover:text-brick-ember-400" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-paper">
                  {audience}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-teal-400">
                  {description}
                </p>
              </div>
              <div className="mt-auto flex items-center gap-2 font-mono text-xs font-medium tracking-[0.06em] text-muted-teal-500 group-hover:text-muted-teal-300 transition-colors">
                {cta}
                <ArrowRight size={13} strokeWidth={2} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>

        {/* Primary CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
          <Button asChild variant="light">
            <Link href="/contact">
              Start a Collaboration
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="inverse">
            <Link href="/about">
              Contact AddAuto
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
