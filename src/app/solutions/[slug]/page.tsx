import {CorporatePage,meta} from "@/components/corporate-page";
import {collections} from "@/data/corporate";
type Props={params:Promise<{slug:string}>};
export const generateStaticParams=()=>collections["solutions"].map(({slug})=>({slug}));
export async function generateMetadata({params}:Props){return meta("solutions/"+(await params).slug)}
export default async function Page({params}:Props){return <CorporatePage path={"solutions/"+(await params).slug}/>}
