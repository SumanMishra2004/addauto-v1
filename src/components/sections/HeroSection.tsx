import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden border-b border-line bg-paper pt-(--site-header-height)"
    >
      {/* Circuit trace background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/hero-circuit-traces.svg')] bg-size-[315px_240px] bg-top bg-repeat opacity-[0.07] [mask-image:linear-gradient(to_bottom,black_60%,transparent)] sm:bg-size-[480px_366px]"
      />

      {/* Main two-column layout */}
      <div className="relative z-10 mx-auto flex w-full max-w-screen-xl flex-1 flex-col gap-10 px-gutter py-10 sm:py-14 lg:flex-row lg:items-center lg:gap-16 lg:py-20 xl:gap-24">

        {/* ── Left: Text content ─────────────────────────────────── */}
        <div className="flex flex-col lg:max-w-[52%] xl:max-w-[48%]">

          {/* Eyebrow */}
          <p className="flex items-center gap-3 font-mono text-[0.65rem] font-medium tracking-[0.18em] text-brick-ember-600 sm:text-xs">
            <span className="h-px w-6 shrink-0 bg-brick-ember-400" aria-hidden="true" />
            STUDENT INNOVATION · RESEARCH · ENGINEERING
          </p>

          {/* Heading */}
          <h1
            id="hero-title"
            className="mt-4 font-display text-[clamp(2.4rem,7.2vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.045em] text-balance text-muted-teal-950 sm:mt-5"
          >
            From Student Ideas<br />
            to <span className="text-brick-ember-500">Real-World</span><br />
            Innovation.
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-muted-teal-700 sm:mt-6 sm:text-lg">
            We empower students and researchers through technical mentorship, project development, industry connections, and access to the resources needed to turn innovative ideas into practical solutions.
          </p>

          {/* Stats row */}
          <div className="mt-7 flex flex-wrap gap-6 border-t border-line pt-6 sm:mt-8 sm:gap-8">
            {[
              { value: "4", label: "Innovation Verticals" },
              { value: "R&D", label: "Driven Mentorship" },
              { value: "360°", label: "Student Support" },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="font-display text-2xl font-bold tracking-[-0.04em] text-muted-teal-800">{value}</p>
                <p className="mt-0.5 font-mono text-[0.6rem] tracking-[0.1em] text-muted-teal-500 uppercase sm:text-[0.65rem]">{label}</p>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
            <Button asChild variant="contrast">
              <Link href="/#what-we-do">
                Explore What We Do
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/partnerships">
                Partner With Us
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        {/* ── Right: Image composition ───────────────────────────── */}
        <div className="relative min-h-[20rem] flex-1 lg:min-h-0 lg:self-stretch">

          {/* Main image */}
          <div className="relative h-full min-h-[20rem] overflow-hidden rounded-sm border border-line bg-muted-teal-100 lg:absolute lg:inset-0 lg:min-h-0 lg:rounded-none">
            <Image
              src="/images/hero.webp"
              alt="Students working on electronic prototypes and embedded systems in a research lab"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover object-center"
              quality={85}
            />
            {/* Subtle dark overlay at bottom for readability */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-muted-teal-950/40 to-transparent"
            />

            {/* Technical annotation — bottom left */}
            <div className="absolute bottom-4 left-4 flex items-center gap-2">
              <span className="size-2 rounded-full bg-brick-ember-500 ring-2 ring-brick-ember-500/30" aria-hidden="true" />
              <span className="font-mono text-[0.6rem] tracking-[0.12em] text-honeydew-50 uppercase drop-shadow">
                Research &amp; Development Lab
              </span>
            </div>
          </div>

          {/* Floating tag — top right (desktop) */}
          <div
            aria-hidden="true"
            className="absolute -top-3 -right-3 hidden rounded-sm border border-line bg-paper px-3 py-2 shadow-sm lg:block"
          >
            <p className="font-mono text-[0.58rem] font-medium tracking-[0.1em] text-muted-teal-600 uppercase">
              Innovation Ecosystem
            </p>
          </div>
        </div>
      </div>

      {/* ── Bottom strip ──────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="relative z-10 border-t border-line bg-paper px-gutter py-3"
      >
        <div className="mx-auto flex max-w-screen-xl flex-wrap items-center gap-x-8 gap-y-1">
          {[
            "Student Mentorship",
            "Project Development",
            "Industry Linkage",
            "Hardware Solutions",
            "Research & Innovation",
          ].map((item) => (
            <span
              key={item}
              className="flex items-center gap-2 font-mono text-[0.6rem] font-medium tracking-[0.1em] text-muted-teal-500 uppercase sm:text-[0.65rem]"
            >
              <span className="size-1 rounded-full bg-brick-ember-400" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
