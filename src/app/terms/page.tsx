import type { Metadata } from "next";
import Link from "next/link";
import { Subpage } from "@/components/subpage";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return <Subpage label="Legal" title="Terms &amp; conditions" description="Company-approved terms and conditions are pending.">
    <div className="max-w-[62ch] space-y-3 border-t border-line pt-5">
      <h2 className="font-display text-xl font-medium">Catalogue and research previews</h2>
      <p className="leading-7 text-copy">The website presents hardware categories and illustrative research areas for enquiries. Contact AddAuto to discuss sourcing, availability, or a proposed collaboration.</p>
      <Link className="inline-block underline underline-offset-4" href="/#contact">Contact AddAuto</Link>
    </div>
  </Subpage>;
}
