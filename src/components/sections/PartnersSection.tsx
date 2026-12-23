import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/shared";
import { partnerCategories } from "@/data/home";

function PartnerPlaceholderLogo({ name }: { name: string }) {
  // Generates a consistent, clean monogram placeholder from the partner name
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div className="flex h-14 w-full items-center justify-center rounded-sm border border-line bg-paper px-4 transition-all duration-200 group-hover:border-muted-teal-300 group-hover:bg-honeydew-50">
      <span className="font-display text-sm font-semibold tracking-tight text-muted-teal-400 group-hover:text-muted-teal-700 transition-colors">
        {initials}
      </span>
    </div>
  );
}

export function PartnersSection() {
  return (
    <section id="partners" className="border-b border-line bg-paper px-gutter py-16 md:py-24">
      <div className="mx-auto max-w-screen-xl">

        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[44ch]">
            <SectionLabel>04 / PARTNERSHIPS</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] text-balance text-muted-teal-950 lg:text-5xl">
              Growing Through<br className="hidden sm:block" /> Collaboration.
            </h2>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted-teal-700">
              Working together with academic institutions, research communities, technology organizations, and industry partners to create meaningful innovation opportunities.
            </p>
          </div>
          <Link
            href="/partnerships"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-edge px-4 py-2.5 font-mono text-xs font-medium tracking-[0.06em] text-muted-teal-700 transition-colors hover:border-ink hover:text-ink"
          >
            Explore Partnerships
            <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        {/* Partner categories */}
        <div className="mt-12 grid gap-10 md:mt-14 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-12">
          {partnerCategories.map((category) => (
            <div key={category.id}>

              {/* Category label */}
              <div className="flex items-center gap-3 border-b border-line pb-3">
                <span className="size-1.5 rounded-full bg-brick-ember-500 shrink-0" aria-hidden="true" />
                <h3 className="font-mono text-xs font-medium tracking-[0.1em] text-muted-teal-600 uppercase">
                  {category.label}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted-teal-600">
                {category.description}
              </p>

              {/* Partner logo grid */}
              <ul
                className="mt-4 grid grid-cols-3 gap-3"
                aria-label={`${category.label} logos`}
              >
                {category.partners.map((partner) => (
                  <li key={partner.id} className="group" title={partner.description}>
                    <PartnerPlaceholderLogo name={partner.name} />
                    <p className="mt-1.5 text-center font-mono text-[0.6rem] leading-tight tracking-[0.04em] text-muted-teal-500">
                      {partner.name}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mt-10 font-mono text-[0.6rem] tracking-[0.06em] text-muted-teal-400">
          Partner logos and details to be added when confirmed. Placeholders shown above.
        </p>

        {/* CTA strip */}
        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[50ch] text-sm text-muted-teal-700">
            Interested in becoming an AddAuto partner? We collaborate with universities, research organizations, and industry companies.
          </p>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-medium tracking-[0.08em] text-brick-ember-600 hover:underline underline-offset-4"
          >
            Become a partner →
          </Link>
        </div>
      </div>
    </section>
  );
}
