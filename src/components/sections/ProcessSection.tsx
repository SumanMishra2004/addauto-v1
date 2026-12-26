import { Heading } from "@/components/shared";
import { stages } from "@/data/home";

export function ProcessSection() {
  return (
    <section id="approach" className="border-t border-line bg-surface px-gutter py-16 md:py-24">
      <Heading label="05 / OUR APPROACH" title="An Idea. An Engineering Process. A Working Solution." />
      <ol className="relative mt-9 grid gap-y-7 md:mt-10 md:grid-cols-4 md:gap-x-6 before:absolute before:top-4 before:bottom-4 before:left-4 before:w-px before:bg-edge/60 before:content-[''] md:before:inset-x-4 md:before:bottom-auto md:before:h-px md:before:w-auto">
        {stages.map(([title, text], index) => (
          <li key={title} className="relative z-1 grid grid-cols-[2rem_1fr] gap-x-4 md:block">
            <span
              aria-hidden="true"
              className={`grid size-8 place-items-center rounded-full border font-mono text-xs font-medium ${
                index === 0
                  ? "border-signal bg-signal text-paper"
                  : "border-edge bg-surface text-copy"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="md:mt-5">
              <h3 className="font-display text-2xl font-semibold">{title}</h3>
              <p className="mt-1 max-w-[28ch] font-editorial text-lg leading-6 text-copy">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
