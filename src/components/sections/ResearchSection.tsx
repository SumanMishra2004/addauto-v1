import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Action, Heading, Photo } from "@/components/shared";
import { ProjectCard } from "@/components/listing-cards";
import { contactHref, featuredProjects, researchAreas } from "@/data/home";

const images = ["hardware-workbench-v2", "automation", "sensors"] as const;

export function ResearchSection() {
  const [lead, ...supporting] = researchAreas;
  const collaboration = (
    <article id="innovation" className="py-4">
      <h3 className="font-display text-xl font-semibold">Engineering collaboration</h3>
      <p className="mt-1 max-w-[54ch] font-editorial text-lg leading-6 text-copy">Students and engineers can contribute to an AddAuto-led project or bring an independent prototype to develop and test together.</p>
      <div className="mt-2"><Action href={contactHref("student")} variant="link">Collaborate on a prototype</Action></div>
    </article>
  );
  return (
    <section id="research" className="px-gutter py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <Heading label="04 / RESEARCH & DEVELOPMENT" title="From Experimentation to Engineering Impact." />
        <Action href="#approach" variant="outline">Explore Our R&amp;D Approach</Action>
      </div>
      {featuredProjects.length ? (
        <>
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {featuredProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
          <div className="mt-6 border-t border-line">{collaboration}</div>
        </>
      ) : (
        <>
          <p className="mt-6 font-mono text-xs text-muted">Illustrative research areas</p>
          <div className="mt-3 grid items-start gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
            <Link className="group block" href={`/research#${lead.slug}`}>
              <Photo name={images[0]} alt="Development hardware, sensors, and test probes on an electronics workbench"
                className="aspect-video" sizes="(max-width: 1023px) 100vw, 55vw" />
              <div className="flex items-start justify-between gap-4 border-b border-line py-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold transition-colors group-hover:text-signal">{lead.title}</h3>
                  <p className="mt-1 font-editorial text-lg leading-6 text-copy">{lead.description}</p>
                </div>
                <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
              </div>
            </Link>
            <div className="divide-y divide-line border-y border-line">
              {supporting.map(({ slug, title, description }, index) => (
                <Link key={slug} href={`/research#${slug}`} className="group grid grid-cols-[5rem_1fr_auto] items-center gap-4 py-3 sm:grid-cols-[6rem_1fr_auto]">
                  <Photo name={images[index + 1]} alt="" className="aspect-square" sizes="96px" />
                  <div>
                    <h3 className="font-display text-xl leading-tight font-semibold transition-colors group-hover:text-signal">{title}</h3>
                    <p className="mt-1 font-editorial text-lg leading-6 text-copy">{description}</p>
                  </div>
                  <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
                </Link>
              ))}
              {collaboration}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
