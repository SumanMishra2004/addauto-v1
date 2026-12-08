"use client";
import {corporatePhotos} from "@/config/images";
import {useState} from "react";
import {Action,Photo} from "./shared";
import type {Entry} from "@/data/corporate";
export function Directory({entries,path}:{entries:Entry[];path:string}){
 const [filter,setFilter]=useState("All");
 return <section aria-label="Directory">{["insights","research/projects"].includes(path)&&<div className="mb-10 flex flex-wrap gap-2">{["All",...new Set(entries.map(e=>e.category))].map(c=><button key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)} className="border border-line px-4 py-2 aria-pressed:bg-ink aria-pressed:text-paper">{c}</button>)}</div>}
 <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3">{entries.filter(e=>filter==="All"||filter===e.category).map(e=><article key={e.slug}><Photo name={corporatePhotos[e.slug]?.name ?? e.image} alt={corporatePhotos[e.slug]?.alt ?? e.category+" engineering illustration"} className="aspect-[16/10]"/><p className="mt-4 font-mono text-xs text-muted">{e.category} {e.demo&&" / Demonstration"}</p><h2 className="my-2 font-display text-2xl">{e.title}</h2><p className="mb-3 text-copy">{e.problem}</p><Action href={"/"+path+"/"+e.slug} variant="link">Explore {e.title}</Action></article>)}</div></section>
}

