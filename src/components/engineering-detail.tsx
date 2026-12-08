import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { briefs } from "@/data/engineering-briefs";
import { collections, type Entry } from "@/data/corporate";
import { Action, SectionLabel } from "./shared";

export function EngineeringDetail({entry, parent}: {entry: Entry; parent: string}) {
  const brief = briefs[entry.slug];
  const research = parent === "research/projects";
  const article = parent === "insights";
  const industry = parent === "industries";
  const rows = [
    ["Input", brief.input], ["Processing requirement", brief.method], ["Verification", brief.test],
  ];
  const related = brief.solution && brief.project
    ? [["solutions", brief.solution], ["research/projects", brief.project]]
    : collections[parent].filter(item => item.slug !== entry.slug).sort((a,b) => Number(b.image === entry.image) - Number(a.image === entry.image)).slice(0,2).map(item => [parent,item.slug]);
  return <article className="space-y-12">
    <section className="grid gap-6 lg:grid-cols-[1fr_2fr]">
      <div><SectionLabel>{entry.id} / {entry.category}</SectionLabel><h2 className="mt-4 font-display text-3xl">{article ? "At the bench" : research ? "Experimental objective" : industry ? "Application opportunity" : "Engineering approach"}</h2></div>
      <p className="max-w-[55ch] font-editorial text-2xl leading-relaxed">{entry.approach}</p>
    </section>
    <figure className="bg-ink p-6 text-paper md:p-10"><figcaption className="mb-6 font-mono text-sm">{article || research ? "Measurement sequence" : "Concept architecture"}</figcaption>
      <ol className="grid gap-4 md:grid-cols-3">{brief.flow.map((stage,i)=><li key={stage} className="flex items-center justify-between gap-2 border-t border-paper/35 pt-4"><span><small className="block font-mono text-dark-copy">0{i+1}</small><strong className="font-display text-xl">{stage}</strong></span>{i<2&&<ArrowRight aria-hidden="true" className="shrink-0 rotate-90 md:rotate-0"/>}</li>)}</ol>
    </figure>
    <div className="grid gap-10 lg:grid-cols-[3fr_2fr]"><table className="w-full table-fixed border-collapse text-left"><caption className="pb-4 text-left font-display text-2xl">{article ? "Bench checklist" : research ? "Experimental protocol" : "Proposed technical specifications"}</caption><thead><tr className="bg-surface"><th className="w-2/5 p-3">Parameter</th><th className="p-3">Design criterion</th></tr></thead><tbody>{rows.map(([k,v])=><tr key={k} className="border-b border-line"><th scope="row" className="p-3 align-top font-medium">{k}</th><td className="p-3">{v}</td></tr>)}</tbody></table>
      <aside className="space-y-4 border-t border-line pt-4"><h2 className="font-display text-2xl">{research?"Evaluation and contributors":article?"Interpreting the record":industry?"Scoping a pilot":"Development status"}</h2><p>{research?"Proposed study. A domain contributor should define the reference condition and an instrumentation contributor should maintain the measurement record. Results are pending.":article?"Keep the raw capture alongside the processed result. Record which condition changed and whether the comparison can be repeated with the same settings.":industry?"Agree on access to representative inputs, operating limits and an acceptance test with the site team before selecting hardware.":"Illustrative concept. Component selection and operating limits require bench validation against the intended application."}</p><Link href="/capabilities" className="underline">Explore engineering capabilities</Link></aside></div>
    <section><h2 className="mb-3 font-display text-2xl">Related reading</h2>{related.map(([group,slug])=><div key={slug}><Action variant="link" href={"/"+group+"/"+slug}>{collections[group].find(item=>item.slug===slug)?.title}</Action></div>)}</section>
  </article>
}
