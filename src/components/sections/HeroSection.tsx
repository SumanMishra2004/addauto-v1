import { Bot, CircuitBoard, Cog, FlaskConical, Layers3 } from "lucide-react";
import { site } from "@/config/site";
import { Action, Photo } from "@/components/shared";
import { TrustSection } from "@/components/sections/TrustSection";

const chips = [
  { icon: Cog,          label: "Automation Engineering" },
  { icon: CircuitBoard, label: "Embedded Systems" },
  { icon: Bot,          label: "Robotics & AI" },
  { icon: FlaskConical, label: "R&D & Prototyping" },
  { icon: Layers3,      label: "Product Engineering" },
] as const;

const stats = [
  { value: "5+",    label: "Engineering Domains" },
  { value: "R&D",   label: "Driven Innovation" },
  { value: "360°",  label: "Technology Solutions" },
] as const;

export function HeroSection() {
  const reduced = useReducedMotion();

  // Top content: eyebrow → heading lines → sub-headline → chips
  // Starts immediately, finishes ~0.65 s in
  const topList = makeList(0.08, 0.05);

  // Bottom content: stats → buttons
  // Starts at 0.3 s so it doesn't feel disconnected from top
  const bottomList = makeList(0.09, 0.3);

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-screen min-h-svh flex-col overflow-hidden border-b border-line bg-paper pt-(--site-header-height)">
      <div className="relative isolate flex min-h-[max(25rem,calc(var(--meeting-y)+clamp(8rem,16vw,15rem)))] flex-1 flex-col [--meeting-y:calc(50svh-var(--site-header-height))]">

        {/* Circuit trace background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-3 bg-[url('/images/hero-circuit-traces.svg')] bg-size-[315px_240px] bg-top bg-repeat opacity-[0.12] [mask-image:linear-gradient(to_bottom,black_75%,transparent)] sm:bg-size-[420px_320px] sm:opacity-[0.1]" />

        {/* Decorative SVG drawings */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-2 overflow-hidden">
          <div className="absolute top-[clamp(2rem,7svh,3.75rem)] left-[5vw] aspect-[8/5] w-[clamp(10rem,min(62vw,29svh),20rem)] bg-[url('/images/hero-board-drawing.svg')] bg-contain bg-no-repeat opacity-[0.34] sm:top-[calc(var(--meeting-y)+clamp(3rem,6vw,6rem))] sm:left-gutter sm:w-[clamp(9rem,27vw,26rem)] sm:opacity-[0.28]" />
          <div className="absolute top-[calc(var(--meeting-y)+clamp(5rem,8svh,7rem))] right-[4vw] aspect-[8/5] w-[clamp(10rem,min(56vw,27svh),18rem)] bg-[url('/images/hero-signal-drawing.svg')] bg-contain bg-no-repeat opacity-[0.34] sm:top-[calc(var(--meeting-y)+clamp(3.5rem,7vw,7rem))] sm:right-gutter sm:w-[clamp(9rem,27vw,26rem)] sm:opacity-[0.28]" />
          <span className="absolute top-(--meeting-y) left-1/2 size-6 -translate-1/2 rounded-full border border-dashed border-black/30 before:absolute before:inset-x-0 before:top-1/2 before:border-t before:border-black/20 before:content-[''] after:absolute after:inset-y-0 after:left-1/2 after:border-l after:border-black/20 after:content-['']" />
        </div>

        {/* Hero image */}
        <div className="pointer-events-none absolute inset-0 -z-1">
          <Photo
            src="/images/hardware-in-reach-transparent.png"
            alt={site.heroImageAlt}
            sizes="(max-width: 359px) 592px, (max-width: 407px) 165vw, (max-width: 639px) 672px, 113vw"
            hero
            className="absolute top-(--meeting-y) left-1/2 aspect-square w-[clamp(37rem,165vw,42rem)] -translate-x-1/2 -translate-y-1/2 bg-transparent sm:w-[max(113%,36rem)]"
            imageClassName="object-contain"
          />
        </div>

        {/* ── Top text block ───────────────────────────────────────────── */}
        <div className="relative z-10 w-full px-gutter pt-10 text-center sm:pt-14">

          {/* Eyebrow */}
          <p className="mx-auto grid w-fit grid-cols-[minmax(1rem,8vw)_auto_minmax(1rem,8vw)] items-center gap-3 font-mono text-[0.62rem] font-medium leading-5 tracking-[0.15em] text-muted-teal-600 before:h-px before:bg-muted-teal-400/55 before:content-[''] after:h-px after:bg-muted-teal-400/55 after:content-[''] max-[360px]:grid-cols-[0.5rem_auto_0.5rem] max-[360px]:gap-2 max-[360px]:tracking-[0.08em] sm:gap-5 sm:text-xs sm:tracking-[0.22em]">
            <span>ENGINEER · AUTOMATE · INNOVATE</span>
          </p>

          {/* Heading */}
          <motion.h1
            id="hero-title"
            className="mx-auto mt-3 max-w-[20ch] font-display text-[clamp(2.15rem,9.6vw,3.75rem)] font-bold leading-[0.94] tracking-[-0.055em] text-balance text-muted-teal-950 max-[360px]:text-[1.75rem] sm:mt-4 sm:text-[clamp(2rem,8.4vw,3.75rem)] lg:max-w-none lg:text-[clamp(3.75rem,min(6.15vw,9.5svh),5.625rem)]"
          >
            <span className="block">Engineering Ideas.</span>
            Into <span className="text-muted-teal-500">Intelligent Reality.</span>
          </h1>

          {/* Sub-headline */}
          <p className="mx-auto mt-3 max-w-[43ch] text-sm leading-[1.45] tracking-[-0.015em] text-muted-teal-800 sm:mt-4 sm:max-w-[57ch] sm:text-base">
            From hardware innovation to intelligent automation, we turn engineering
            possibilities into practical technology solutions.
          </p>

          {/* Capability chips */}
          <div className="mx-auto mt-6 flex max-w-[42rem] flex-wrap justify-center gap-2 sm:mt-7">
            {chips.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-muted-teal-200 bg-honeydew-50/80 px-3 py-1 font-mono text-[0.65rem] font-medium tracking-[0.06em] text-muted-teal-700"
              >
                <Icon size={11} strokeWidth={1.75} aria-hidden="true" className="text-muted-teal-500" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* ── Bottom stats + CTA ───────────────────────────────────────── */}
        <div className="absolute bottom-8 left-1/2 z-10 w-full max-w-2xl -translate-x-1/2 px-gutter sm:bottom-12">

          {/* Stat row */}
          <div className="mb-6 flex justify-center gap-6 sm:gap-10">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-display text-xl font-bold tracking-[-0.04em] text-muted-teal-700 sm:text-2xl">{value}</p>
                <p className="mt-0.5 font-mono text-[0.6rem] tracking-[0.1em] text-muted-teal-500 uppercase sm:text-[0.65rem]">{label}</p>
              </div>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <div className="flex justify-center gap-x-3 max-[360px]:[&_a]:px-1.5 max-[360px]:[&_a]:text-[0.6875rem] max-[360px]:[&_a]:whitespace-nowrap max-[360px]:[&_a>svg]:hidden sm:gap-x-5 max-sm:[&_a]:min-h-10 max-sm:[&_a]:px-2 max-sm:[&_a]:text-xs max-sm:[&_a]:leading-4">
            <Action href="#capabilities">Explore Our Capabilities</Action>
            <Action href="#about" variant="link">Discover AddAuto</Action>
          </div>
        </div>

        {/* Side labels (desktop only) */}
        <p className="absolute top-[15%] right-gutter hidden border-l border-muted-teal-400/60 pl-3 font-mono text-[0.65rem] leading-5 tracking-[0.16em] text-muted-teal-600 lg:block" aria-hidden="true">
          PRECISION<br />AUTOMATION<br />INNOVATION
        </p>
        <p className="absolute bottom-[12%] left-gutter hidden border-l border-muted-teal-400/60 pl-3 font-mono text-[0.65rem] leading-5 tracking-[0.16em] text-muted-teal-600 lg:block" aria-hidden="true">
          IDEAS<br />ENGINEERED<br />INTO IMPACT
        </p>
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
