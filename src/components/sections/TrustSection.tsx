<<<<<<< HEAD
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const partners = [
  {
    label: "Hardware Innovation",
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=160&h=80&fit=crop&auto=format",
  },
  {
    label: "Industrial Automation",
    src: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=160&h=80&fit=crop&auto=format",
  },
  {
    label: "Electronics",
    src: "https://images.unsplash.com/photo-1601132359864-c974e79890ac?w=160&h=80&fit=crop&auto=format",
  },
  {
    label: "Research & Development",
    src: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=160&h=80&fit=crop&auto=format",
  },
  {
    label: "Engineering Solutions",
    src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=160&h=80&fit=crop&auto=format",
  },
  {
    label: "Technology Products",
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=160&h=80&fit=crop&auto=format",
  },
  {
    label: "Embedded Systems",
    src: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=160&h=80&fit=crop&auto=format",
  },
  {
    label: "Robotics & AI",
    src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=160&h=80&fit=crop&auto=format",
  },
] as const;

const track = [...partners, ...partners];

export function TrustSection() {
  return (
    <div className="relative overflow-hidden border-t border-line bg-paper py-4 sm:py-5">
      {/* Label */}
      <p className="mb-4 sm:mb-5 text-center font-mono text-[0.58rem] sm:text-[0.65rem] font-medium tracking-[0.12em] sm:tracking-[0.18em] text-copy">
        BUILT ON ENGINEERING. DRIVEN BY INNOVATION.
      </p>

      {/* Edge fade masks */}
      <div className="pointer-events-none absolute bottom-0 left-0 top-8 z-10 w-20 sm:w-32 bg-gradient-to-r from-paper to-transparent" />
      <div className="pointer-events-none absolute bottom-0 right-0 top-8 z-10 w-20 sm:w-32 bg-gradient-to-l from-paper to-transparent" />

      {/* Marquee */}
      <div className="flex overflow-hidden">
        <motion.ul
          className="flex shrink-0 items-center gap-0"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, ease: "linear", repeat: Infinity }}
          aria-hidden="true"
        >
          {track.map(({ label, src }, i) => (
            <li key={i} className="flex items-center gap-0">
              <div className="mx-5 sm:mx-8 flex flex-col items-center gap-2">
                <div className="relative h-10 w-20 sm:h-12 sm:w-24 overflow-hidden rounded-md border border-line bg-surface grayscale transition-all duration-300 hover:grayscale-0 hover:border-edge">
                  <Image
                    src={src}
                    alt={label}
                    fill
                    className="object-cover"
                    sizes="96px"
                    unoptimized
                  />
                </div>
                <span className="whitespace-nowrap font-mono text-[0.55rem] sm:text-[0.6rem] tracking-[0.08em] text-copy">
                  {label}
                </span>
              </div>
              <span className="h-6 w-px shrink-0 bg-line/60" aria-hidden="true" />
            </li>
          ))}
        </motion.ul>
      </div>

      <ul className="sr-only">
        {partners.map(({ label }) => (
          <li key={label}>{label}</li>
=======
const pillars = [
  "Student Mentorship",
  "Research Guidance",
  "Project Development",
  "Industry Linkage",
  "Hardware Solutions",
  "Innovation Support",
];

export function TrustSection() {
  return (
    <div className="border-t border-line bg-paper px-gutter pt-3 pb-5 sm:pt-4 sm:pb-7">
      <p className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center font-mono text-[0.58rem] font-medium tracking-[0.09em] text-copy before:h-px before:bg-edge/50 before:content-[''] after:h-px after:bg-edge/50 after:content-[''] sm:gap-5 sm:text-xs sm:tracking-[0.18em]">
        BRIDGING STUDENT INNOVATION, RESEARCH & INDUSTRY
      </p>
      <ul className="mt-3 grid grid-cols-2 gap-y-1 text-center text-xs font-semibold text-copy sm:mt-4 sm:grid-cols-3 sm:gap-y-2 sm:text-sm lg:grid-cols-6">
        {pillars.map((name) => (
          <li key={name} className="grid min-h-9 place-items-center border-l border-line px-2 last:border-r sm:min-h-10">
            {name}
          </li>
>>>>>>> a2263062d6252653e955bccfbd2051805dd9686c
        ))}
      </ul>
    </div>
  );
}
