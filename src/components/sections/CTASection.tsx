import { Action, Heading } from "@/components/shared";

export function CTASection() {
  return (
    <section
      id="partnership"
      className="relative isolate overflow-hidden bg-charcoal-950 px-gutter py-16 text-paper md:py-24 [&_:focus-visible]:outline-charcoal-200"
    >
      {/* Decorative geometric rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[13%] -z-1 hidden -translate-y-1/2 opacity-50 lg:block"
      >
        <div className="grid size-56 rotate-45 place-items-center rounded-[35%] border border-forest-700 2xl:size-72">
          <div className="grid size-3/4 place-items-center rounded-[35%] border border-forest-800">
            <div className="grid size-2/3 place-items-center rounded-[35%] border border-forest-800">
              <span className="size-2 rounded-full bg-ember-500" />
            </div>
          </div>
        </div>
      </div>

      <Heading
        label="Collaboration"
        title="Have an Engineering Challenge?"
        dark
      >
        Let's explore what we can build, automate and innovate together.
      </Heading>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Action href="#contact" variant="light">Start a Conversation</Action>
        <Action href="#about" variant="inverse">Explore AddAuto</Action>
      </div>
    </section>
  );
}
