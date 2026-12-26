import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Action, Photo, SectionLabel } from "@/components/shared";
import { showcaseItems } from "@/data/home";

export function ResearchShowcaseSection() {
  const [lead, ...rest] = showcaseItems;

  return (
    <section id="research-showcase" className="border-b border-line bg-muted-teal-50 px-gutter py-16 md:py-24">
      <div className="mx-auto max-w-screen-xl">

        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[44ch]">
            <SectionLabel>05 / RESEARCH & PROJECTS</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] text-balance text-muted-teal-950 lg:text-5xl">
              Ideas Deserve<br className="hidden sm:block" /> to Be Seen.
            </h2>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted-teal-700">
              Discover the research, projects, and innovations developed by emerging engineers and researchers.
            </p>
          </div>
          <Action href="/research/projects" variant="outline">Explore Innovations</Action>
        </div>

        {/* Disclaimer */}
        <p className="mt-8 font-mono text-[0.6rem] tracking-[0.06em] text-muted-teal-400 uppercase">
          Demonstration content only — not actual company projects
        </p>

        {/* Editorial card grid */}
        <div className="mt-4 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">

          {/* Lead card — large */}
          <article className="group">
            <Link href="/research/projects" className="block">
              <div className="overflow-hidden border border-line bg-paper">
                <Photo
                  name={lead.image}
                  alt={lead.imageAlt}
                  className="aspect-video transition-transform duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 1023px) 100vw, 60vw"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="size-1 rounded-full bg-brick-ember-500 shrink-0" aria-hidden="true" />
                    <p className="font-mono text-[0.65rem] font-medium tracking-[0.1em] text-brick-ember-600 uppercase">
                      {lead.category}
                    </p>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-muted-teal-950 transition-colors group-hover:text-brick-ember-600">
                    {lead.title}
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted-teal-700">
                    {lead.description}
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-muted-teal-400 transition-colors group-hover:text-brick-ember-500"
                />
              </div>
            </Link>
          </article>

          {/* Supporting cards */}
          <div className="flex flex-col gap-6">
            {rest.map((item) => (
              <article key={item.id} className="group border-t border-line pt-5">
                <Link href="/research/projects" className="flex gap-5">
                  <div className="w-28 shrink-0 overflow-hidden border border-line bg-paper sm:w-32">
                    <Photo
                      name={item.image}
                      alt={item.imageAlt}
                      className="aspect-square transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="128px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="size-1 rounded-full bg-brick-ember-500 shrink-0" aria-hidden="true" />
                      <p className="font-mono text-[0.6rem] font-medium tracking-[0.1em] text-brick-ember-600 uppercase">
                        {item.category}
                      </p>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-muted-teal-950 transition-colors group-hover:text-brick-ember-600">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-teal-700 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </article>
            ))}

            {/* Invite card */}
            <div className="border-t border-line pt-5">
              <div className="rounded-sm border border-dashed border-muted-teal-300 bg-paper p-5">
                <p className="font-mono text-xs font-medium tracking-[0.06em] text-muted-teal-600 uppercase">
                  Have a project to showcase?
                </p>
                <p className="mt-2 text-sm text-muted-teal-700">
                  AddAuto helps students and researchers present their work to academic institutions and industry partners.
                </p>
                <a
                  href="/contact"
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.08em] text-brick-ember-600 hover:underline underline-offset-4"
                >
                  Submit your project →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
