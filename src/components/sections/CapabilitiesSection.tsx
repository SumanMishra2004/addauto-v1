import { Heading, Photo } from "@/components/shared";
import { capabilities } from "@/data/home";

export function CapabilitiesSection() {
  const [lead, ...supporting] = capabilities;
  return (
    <section id="capabilities" className="px-gutter py-16 md:py-24">
      <Heading label="02 / WHAT WE DO" title="Where Engineering Meets Possibility." />
      <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[1.04fr_1fr] lg:gap-12">
        <article className="border-y border-line">
          <Photo name="hero" alt="Microcontrollers, embedded boards, and sensors on an electronics test surface"
            className="aspect-[1.85] bg-honeydew-100" />
          <div className="grid grid-cols-[auto_1fr] gap-4 py-6 sm:gap-6">
            <span aria-hidden="true" className="font-mono text-3xl leading-none font-medium text-signal">01</span>
            <div>
              <h3 className="font-display text-3xl font-semibold tracking-tight">{lead.title}</h3>
              <p className="mt-2 max-w-[48ch] font-editorial text-xl leading-7 text-copy">{lead.description}</p>
              <p className="mt-3 font-mono text-xs leading-5 text-muted">{lead.points.join(" · ")}</p>
            </div>
          </div>
        </article>
        <div className="divide-y divide-line border-y border-line">
          {supporting.map(({ title, description, points }, index) => (
            <article key={title} className="grid grid-cols-[auto_1fr] gap-4 py-5 sm:gap-6">
              <span aria-hidden="true" className="font-mono text-2xl leading-none text-muted">{String(index + 2).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display text-2xl leading-tight font-semibold">{title}</h3>
                <p className="mt-1 font-editorial text-lg leading-6 text-copy">{description}</p>
                <p className="mt-2 font-mono text-xs leading-5 text-muted">{points.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
