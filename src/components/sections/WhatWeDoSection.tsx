import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo, SectionLabel } from "@/components/shared";
import { verticals } from "@/data/home";

export function WhatWeDoSection() {
  return (
    <section id="what-we-do" className="border-b border-line bg-paper px-gutter py-16 md:py-24">
      <div className="mx-auto max-w-screen-xl">

        {/* Header */}
        <div className="max-w-[60ch]">
          <SectionLabel>02 / WHAT WE DO</SectionLabel>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] text-balance text-muted-teal-950 lg:text-5xl">
            Everything Needed to Turn<br className="hidden sm:block" /> Ideas Into Innovation.
          </h2>
          <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-muted-teal-700">
            From research guidance to product development, industry collaboration, and hardware resources, AddAuto supports the complete innovation journey.
          </p>
        </div>

        {/* Verticals grid */}
        <div className="mt-12 grid gap-0 divide-y divide-line border-y border-line md:mt-14 lg:grid-cols-2 lg:divide-x lg:divide-y-0 lg:border-y-0">
          {verticals.map((v, index) => (
            <article
              key={v.number}
              className={`group relative flex flex-col gap-0 overflow-hidden transition-colors hover:bg-honeydew-50 ${
                // top border on first two for desktop grid
                index < 2 ? "lg:border-t lg:border-line" : ""
              } ${index >= 2 ? "lg:border-b lg:border-line" : ""}`}
            >
              <Link href={v.href} className="flex flex-1 flex-col p-7 md:p-8 lg:p-9">

                {/* Number + title row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span
                      className="font-mono text-[0.65rem] font-medium tracking-[0.12em] text-brick-ember-500 mt-1"
                      aria-hidden="true"
                    >
                      {v.number}
                    </span>
                    <div>
                      <p className="font-mono text-[0.65rem] font-medium tracking-[0.1em] text-muted-teal-500 uppercase">
                        {v.tagline}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.025em] text-muted-teal-950 transition-colors group-hover:text-brick-ember-600 lg:text-3xl">
                        {v.title}
                      </h3>
                    </div>
                  </div>
                  <ArrowRight
                    size={18}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-muted-teal-400 transition-all group-hover:translate-x-1 group-hover:text-brick-ember-500"
                  />
                </div>

                {/* Image */}
                <div className="mt-5 overflow-hidden border border-line">
                  <Photo
                    name={v.image}
                    alt={v.imageAlt}
                    className="aspect-[2.4] transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 1023px) 100vw, 50vw"
                  />
                </div>

                {/* Description */}
                <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-muted-teal-700">
                  {v.description}
                </p>

                {/* Points */}
                <p className="mt-4 font-mono text-[0.65rem] leading-6 tracking-[0.06em] text-muted-teal-500">
                  {v.points.join(" · ")}
                </p>

                {/* Explore link */}
                <div className="mt-5 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.06em] text-muted-teal-700 group-hover:text-brick-ember-600 transition-colors">
                  Explore
                  <ArrowRight size={13} strokeWidth={2} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
