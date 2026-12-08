import { Action, Heading, Photo } from "@/components/shared";

export function AboutSection() {
  return (
    <section id="about" className="border-b border-line bg-surface px-gutter py-14 md:py-20 xl:py-24">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:gap-14 2xl:gap-20">
        <div id="our-story" className="min-w-0 lg:order-2">
          <Heading label="01 / ABOUT ADDAUTO" title="From the workbench to the real world">
            We bring hardware sourcing, automation, and applied research together so engineering teams can build and test practical solutions.
          </Heading>
          <p className="mt-4 max-w-[50ch] font-editorial text-lg leading-relaxed text-copy">
            AddAuto Technology Pvt. Ltd. works with engineers, researchers, and student teams from component selection through prototyping and validation.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Action href="#approach" variant="contrast">How We Work</Action>
            <Action href="#research" variant="link">Explore Our Research</Action>
          </div>
        </div>
        <figure className="min-w-0 border-b border-line lg:order-1">
          <Photo name="lab" alt="A green circuit board and electronic test equipment on a sunlit engineering bench"
            className="aspect-4/3 sm:aspect-[1.45]" imageClassName="object-[50%_62%]" sizes="(max-width: 1023px) 100vw, 50vw" />
          <figcaption className="py-3 font-mono text-xs tracking-wide text-muted">Electronics bench / Prototype development</figcaption>
        </figure>
      </div>
    </section>
  );
}
