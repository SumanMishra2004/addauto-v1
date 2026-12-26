"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { Bot, CircuitBoard, Cog, FlaskConical, Layers3 } from "lucide-react";
import { Action } from "@/components/shared";
import { TrustSection } from "@/components/sections/TrustSection";
import { HeroParallaxHand } from "@/components/sections/HeroParallaxHand";

// ─── static data ─────────────────────────────────────────────────────────────

const chips = [
  { icon: Cog,          label: "Automation Engineering" },
  { icon: CircuitBoard, label: "Embedded Systems" },
  { icon: Bot,          label: "Robotics & AI" },
  { icon: FlaskConical, label: "R&D & Prototyping" },
  { icon: Layers3,      label: "Product Engineering" },
] as const;

const stats = [
  { display: "5+",   numeric: 5,    suffix: "+", label: "Engineering Domains" },
  { display: "R&D",  numeric: null, suffix: "",  label: "Driven Innovation"   },
  { display: "360°", numeric: 360,  suffix: "°", label: "Technology Solutions"},
] as const;

// ─── animation primitives ────────────────────────────────────────────────────

// Single, reusable fade-up variant — no nested stagger pyramids
const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

// Container: just controls staggerChildren timing
function makeList(staggerChildren = 0.07, delayChildren = 0): Variants {
  return {
    hidden: {},
    show: { transition: { staggerChildren, delayChildren } },
  };
}

// ─── count-up ────────────────────────────────────────────────────────────────

function CountUp({
  to,
  suffix,
  duration = 1.2,
}: {
  to: number;
  suffix: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const spanRef = useRef<HTMLSpanElement>(null);
  // amount: "0%" means trigger as soon as any part enters the viewport
  const inView = useInView(spanRef, { once: true, amount: 0 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduced) { setCount(to); return; }

    const start = performance.now();
    let handle: number;

    const tick = (now: number) => {
      const p = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
      setCount(Math.round(eased * to));
      if (p < 1) handle = requestAnimationFrame(tick);
    };

    handle = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(handle);
  }, [inView, to, duration, reduced]);

  return (
    <span ref={spanRef}>
      {count}
      {suffix}
    </span>
  );
}

// ─── hero ─────────────────────────────────────────────────────────────────────

export function HeroSection() {
  const reduced = useReducedMotion();

  // Top content: eyebrow → heading lines → sub-headline → chips
  // Starts immediately, finishes ~0.65 s in
  const topList = makeList(0.08, 0.05);

  // Bottom content: stats → buttons
  // Starts at 0.3 s so it doesn't feel disconnected from top
  const bottomList = makeList(0.09, 0.3);

  return (
    <section
      aria-labelledby="hero-title"
      className="
        relative isolate
        flex min-h-screen min-h-svh flex-col
        overflow-hidden
        border-b border-line
        bg-[url('/images/Minimal%20Mint%20Circuit%20Technology%20Background.png')]
        bg-cover bg-center
        pt-(--site-header-height)
      "
    >
      {/*
        Inner wrapper:
        - flex-col so top-text sits at the top, bottom-block sits at the bottom
        - min-h ensures there is always room for the hand image at center
        - CSS var --hand-y used by HeroParallaxHand to place the image at visual center
      */}
      <div
        className="
          relative isolate
          flex flex-1 flex-col
          min-h-[max(32rem,100svh-var(--site-header-height))]
          [--hand-y:calc(50svh_-_var(--site-header-height))]
        "
      >
        {/* Parallax hand (absolutely placed, z-below text) */}
        <HeroParallaxHand />

        {/* ── Top text ─────────────────────────────────────────────────── */}
        <motion.div
          className="relative z-10 w-full px-gutter pt-10 text-center sm:pt-14"
          variants={topList}
          initial="hidden"
          animate="show"
        >
          {/* Eyebrow */}
          <motion.p
            variants={item}
            className="
              mx-auto grid w-fit
              grid-cols-[minmax(0.75rem,6vw)_auto_minmax(0.75rem,6vw)]
              items-center gap-3
              font-mono text-[0.6rem] font-medium leading-5 tracking-[0.14em]
              text-copy
              before:h-px before:bg-copy/40 before:content-['']
              after:h-px  after:bg-copy/40  after:content-['']
              sm:gap-5 sm:text-[0.7rem] sm:tracking-[0.22em]
            "
          >
            <span>ENGINEER · AUTOMATE · INNOVATE</span>
          </motion.p>

          {/* Heading */}
          <motion.h1
            id="hero-title"
            variants={makeList(0.08, 0)}
            className="
              mx-auto mt-3 sm:mt-4
              font-display font-bold leading-[0.94] tracking-[-0.055em]
              text-balance text-ink
              text-[clamp(2rem,9vw,3.5rem)]
              sm:text-[clamp(2.4rem,7.5vw,3.75rem)]
              lg:text-[clamp(3.5rem,5.8vw,5.25rem)]
            "
          >
            <motion.span variants={item} className="block">
              Engineering Ideas.
            </motion.span>
            <motion.span variants={item} className="block">
              Into{" "}
              <span className="text-signal">Intelligent Reality.</span>
            </motion.span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={item}
            className="
              mx-auto mt-3 sm:mt-4
              max-w-[42ch] sm:max-w-[54ch]
              text-sm sm:text-base
              leading-[1.5] tracking-[-0.01em]
              text-copy
            "
          >
            From hardware innovation to intelligent automation, we turn
            engineering possibilities into practical technology solutions.
          </motion.p>

          {/* Capability chips */}
          <motion.div
            variants={makeList(0.065, 0)}
            className="mx-auto mt-5 sm:mt-6 flex max-w-2xl flex-wrap justify-center gap-2"
          >
            {chips.map(({ icon: Icon, label }) => (
              <motion.span
                key={label}
                variants={item}
                className="
                  inline-flex items-center gap-1.5
                  rounded-full border border-line
                  bg-paper/80 px-3 py-1
                  font-mono text-[0.63rem] font-medium tracking-[0.06em]
                  text-ink
                "
              >
                <Icon
                  size={11}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="text-copy"
                />
                {label}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Spacer — pushes bottom block down, hand image sits in this gap ── */}
        <div className="flex-1" aria-hidden="true" />

        {/* ── Bottom stats + CTA ───────────────────────────────────────── */}
        <motion.div
          className="relative z-10 w-full px-gutter pb-16 sm:pb-24"
          variants={bottomList}
          initial="hidden"
          animate="show"
        >
          {/* Stat row */}
          <motion.div
            variants={makeList(0.09, 0)}
            className="mb-5 sm:mb-6 flex justify-center gap-6 sm:gap-10"
          >
            {stats.map(({ display, numeric, suffix, label }) => (
              <motion.div
                key={label}
                variants={item}
                className="text-center"
              >
                <p className="font-display text-xl sm:text-2xl font-bold tracking-[-0.04em] text-forest-700">
                  {numeric !== null ? (
                    <CountUp to={numeric} suffix={suffix} />
                  ) : (
                    display
                  )}
                </p>
                <p className="mt-0.5 font-mono text-[0.58rem] sm:text-[0.63rem] tracking-widest text-copy uppercase">
                  {label}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            variants={makeList(0.08, 0)}
            className="
              flex justify-center gap-x-3 sm:gap-x-5
              [&_a]:min-h-10 sm:[&_a]:min-h-auto
              [&_a]:px-3   sm:[&_a]:px-auto
              [&_a]:text-xs sm:[&_a]:text-sm
              max-[360px]:[&_a]:px-2
              max-[360px]:[&_a]:text-[0.65rem]
              max-[360px]:[&_a>svg]:hidden
            "
          >
            <motion.div variants={item}>
              <Action href="#capabilities">Explore Our Capabilities</Action>
            </motion.div>
            <motion.div variants={item}>
              <Action href="#about" variant="link">
                Discover AddAuto
              </Action>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Side labels — desktop only, fade in after main sequence */}
        <motion.p
          className="absolute top-[16%] right-gutter hidden lg:block border-l border-edge/60 pl-3 font-mono text-[0.63rem] leading-5 tracking-[0.16em] text-copy"
          aria-hidden="true"
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            delay: reduced ? 0 : 0.9,
            duration: 0.5,
            ease: "easeOut",
          }}
        >
          PRECISION
          <br />
          AUTOMATION
          <br />
          INNOVATION
        </motion.p>

        <motion.p
          className="absolute bottom-[14%] left-gutter hidden lg:block border-l border-edge/60 pl-3 font-mono text-[0.63rem] leading-5 tracking-[0.16em] text-copy"
          aria-hidden="true"
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            delay: reduced ? 0 : 0.9,
            duration: 0.5,
            ease: "easeOut",
          }}
        >
          IDEAS
          <br />
          ENGINEERED
          <br />
          INTO IMPACT
        </motion.p>
      </div>

      <TrustSection />
    </section>
  );
}
