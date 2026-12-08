import type { Metadata } from "next";
import Link from "next/link";
import { Subpage } from "@/components/subpage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return <Subpage label="Legal" title="Privacy policy" description="A company-approved privacy policy is pending.">
    <div className="max-w-[62ch] space-y-3 border-t border-line pt-5">
      <h2 className="font-display text-xl font-medium">Enquiry form</h2>
      <p className="leading-7 text-copy">The form collects the name, email address, optional organization, topic, and message you provide. The website sends these details to the configured enquiry system so the team can respond.</p>
      <Link className="inline-block underline underline-offset-4" href="/#contact">Ask a privacy question</Link>
    </div>
  </Subpage>;
}
