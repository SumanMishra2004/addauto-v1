import type { Metadata } from "next";
import { DirectoryItem, Subpage } from "@/components/subpage";
import { contactHref, hardwareCategories } from "@/data/home";

export const metadata: Metadata = { title: "Hardware Categories" };

export default function HardwarePage() {
  return <Subpage label="Hardware catalogue" title="Hardware categories" description="Explore the types of hardware AddAuto works with. Images illustrate the categories. For component sourcing and availability, send a hardware enquiry.">
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {hardwareCategories.map(({ slug, title, description }) => <DirectoryItem key={slug} slug={slug} photo={slug} title={title} description={description} href={contactHref("hardware", true)} action={`Ask about ${title}`} />)}
    </div>
  </Subpage>;
}
