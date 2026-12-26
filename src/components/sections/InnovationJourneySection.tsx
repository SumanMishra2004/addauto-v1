import { SectionLabel } from "@/components/shared";
import { journeySteps } from "@/data/home";

export function InnovationJourneySection() {
  return (
    <section id="innovation-journey" className="border-b border-line bg-muted-teal-50 px-gutter py-16 md:py-24">
      <div className="mx-auto max-w-screen-xl">

        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[44ch]">
            <SectionLabel>03 / THE INNOVATION JOURNEY</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] text-balance text-muted-teal-950 lg:text-5xl">
              An Idea Is Just<br className="hidden sm:block" /> the Beginning.
            </h2>
          </div>
          <p className="max-w-[42ch] text-base leading-relaxed text-muted-teal-700 lg:text-right">
            AddAuto supports every phase of the innovation process, from idea to realized product.
          </p>
        </div>

        {/* Steps — horizontal on desktop, vertical on mobile */}
        <div className="relative mt-12 md:mt-16">

          {/* Connecting line — desktop only */}
          <div
            aria-hidden="true"
            className="absolute top-5 right-0 left-0 hidden h-px bg-line lg:block"
            style={{ top: "1.25rem" }}
          />

          <ol className="relative grid gap-y-8 lg:grid-cols-5 lg:gap-x-6">
            {journeySteps.map((step, index) => (
              <li key={step.number} className="relative flex gap-5 lg:block">

                {/* Vertical connector line — mobile only */}
                {index < journeySteps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute top-10 bottom-[-2rem] left-5 w-px bg-line lg:hidden"
                  />
                )}

                {/* Step circle */}
                <div className="relative z-10 shrink-0 lg:mb-5">
                  <div
                    className={`grid size-10 place-items-center rounded-full border-2 font-mono text-xs font-semibold transition-colors ${
                      index === 0
                        ? "border-brick-ember-500 bg-brick-ember-500 text-paper"
                        : "border-line bg-muted-teal-50 text-muted-teal-600"
                    }`}
                  >
                    {step.number}
                  </div>
                </div>

                {/* Text */}
                <div className="lg:mt-0">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-muted-teal-950">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-[26ch] text-sm leading-relaxed text-muted-teal-700">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Bottom callout */}
        <div className="mt-12 border-t border-line pt-8 md:mt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[52ch] text-sm text-muted-teal-600">
              Whether you are at the discovery stage or ready to connect with industry partners, AddAuto provides the mentorship, tools, and networks to move forward.
            </p>
            <a
              href="/#what-we-do"
              className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-medium tracking-[0.08em] text-brick-ember-600 underline-offset-4 hover:underline"
            >
              Explore our verticals →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
