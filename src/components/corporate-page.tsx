import {EngineeringDetail} from "./engineering-detail";
import {corporatePhotos} from "@/config/images";
import Link from "next/link";
import {notFound} from "next/navigation";
import {Brand,Photo,Action,SectionLabel} from "./shared";
import {Footer} from "./layout/Footer";
import {Directory} from "./corporate-directory";
import {CorporateEnquiry} from "./corporate-enquiry";
import {pages} from "@/data/corporate-pages";
import {collections} from "@/data/corporate";
const nav=["about","capabilities","industries","solutions","research","research/projects","partnerships","insights","contact"];
const label=(s:string)=>s==="research/projects"?"Research projects":s.replaceAll("-"," ");
function resolve(path:string){
 if(pages[path]) return {parent:path,entry:undefined,info:pages[path]};
 const parent=path.slice(0,path.lastIndexOf("/"));
 const entry=collections[parent]?.find(e=>path===parent+"/"+e.slug);
 if(!entry) notFound();
 return {parent,entry,info:[entry.title,entry.problem,entry.image]};
}
export function meta(path:string){const {info}=resolve(path);return {title:info[0],description:info[1],openGraph:{title:info[0],description:info[1]},...(process.env.SITE_URL?{alternates:{canonical:"/"+path}}:{})}}
export function CorporatePage({path}:{path:string}){
 const {parent,entry,info:[title,intro,image,...sections]}=resolve(path);
 const photo=entry ? corporatePhotos[entry.slug] : undefined;
 const links=nav.map(n=><Link key={n} aria-current={path===n?"page":undefined} className="block py-2 capitalize hover:underline aria-[current=page]:text-signal" href={"/"+n}>{label(n)}</Link>);
 return <><header className="relative z-20 flex items-center justify-between gap-6 border-b border-line bg-paper px-gutter py-4"><Brand/><nav aria-label="Company" className="hidden flex-wrap gap-x-5 text-sm xl:flex">{links}</nav><details className="xl:hidden"><summary className="cursor-pointer p-2">Menu</summary><nav className="absolute inset-x-0 top-full grid grid-cols-2 border-b border-line bg-paper px-gutter py-4">{links}</nav></details></header>
 <main><header className="grid bg-surface md:grid-cols-[3fr_2fr]"><div className="self-center px-gutter py-14 lg:py-24"><SectionLabel>{entry?.demo?"Demonstration / ":"AddAuto / "}{label(parent)}</SectionLabel><h1 className="mt-5 max-w-[21ch] font-display text-[clamp(2.4rem,5vw,5rem)] leading-none font-medium tracking-tight">{title}</h1><p className="mt-6 max-w-[52ch] font-editorial text-2xl leading-snug text-copy">{intro}</p></div>{image&&<Photo name={photo?.name ?? image} alt={photo?.alt ?? image.replaceAll("-"," ")+" engineering scene"} className="min-h-52 md:min-h-80" hero/>}</header>
 <div className="space-y-10 px-gutter py-12 md:py-20">{sections.map((s,i)=>{const [h,p]=s.split("|");return <section id={h.toLowerCase().replace(/[^a-z0-9]+/g,"-")} key={h} className="grid gap-4 border-t border-line pt-6 md:grid-cols-[4rem_1fr_1.4fr]"><span className="font-mono text-sm text-signal">{String(i+1).padStart(2,"0")}</span><h2 className="font-display text-3xl">{h}</h2><p className="max-w-[60ch] font-editorial text-xl text-copy">{p}</p></section>})}
 {entry?<EngineeringDetail entry={entry} parent={parent}/>:collections[path]&&<Directory entries={collections[path]} path={path}/>}
 {["contact","partnerships"].includes(path)?<CorporateEnquiry partnership={path==="partnerships"}/>:<Action href={path==="research"?"/research/projects":"/contact"}>{path==="research"?"Browse research projects":"Discuss an engineering challenge"}</Action>}</div></main><Footer/></>
}

