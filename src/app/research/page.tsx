import type { Metadata } from "next";
import { DirectoryItem, Subpage } from "@/components/subpage";
import { contactHref, researchAreas } from "@/data/home";

export const metadata: Metadata = { title: "Research & Development" };

const photos = ["hero", "lab", "team"];

export default function ResearchPage() {
  return <Subpage label="Engineering" title="Research & development" description="Explore illustrative areas for hardware research and collaboration. These previews show the kinds of engineering challenges an enquiry might cover.">
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {researchAreas.map(({ slug, title, description }, index) => <DirectoryItem key={slug} slug={slug} photo={photos[index]} title={title} description={description} href={contactHref("research", true)} action={`Discuss ${title}`} />)}
    </div>
  </Subpage>;
}
