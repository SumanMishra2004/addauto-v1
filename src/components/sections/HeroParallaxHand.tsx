"use client";

import { useReducedMotion, useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import { Photo } from "@/components/shared";
import { site } from "@/config/site";

export function HeroParallaxHand() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "-14%"]);
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 0.96]);

  return (
    <div ref={sectionRef} className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      {/* Entry fade */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, y: reduced ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ willChange: "opacity, transform" }}
      >
        {/* Scroll-driven parallax — fills the full section, no width cap */}
        <motion.div
          style={{ y, scale, willChange: "transform" }}
          className="absolute inset-0"
        >
          <Photo
            src="/images/hardware-in-reach-transparent.png"
            alt={site.heroImageAlt}
            sizes="100vw"
            hero
            className="absolute inset-0 size-full bg-transparent"
            imageClassName="object-contain"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
