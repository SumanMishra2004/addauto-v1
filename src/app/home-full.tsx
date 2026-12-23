import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { WhatWeDoSection } from "@/components/sections/WhatWeDoSection";
import { InnovationJourneySection } from "@/components/sections/InnovationJourneySection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { ResearchShowcaseSection } from "@/components/sections/ResearchShowcaseSection";
import { CollaborationCTASection } from "@/components/sections/CollaborationCTASection";
import { ContactSection } from "@/components/contact-section";

export const metadata: Metadata = process.env.SITE_URL ? { alternates: { canonical: "/" } } : {};

export default function Home() {
  return (
    <>
      <a
        className="fixed top-3 left-3 z-30 -translate-y-24 rounded-md bg-ink px-4 py-2 text-paper focus:translate-y-0"
        href="#main-content"
      >
        Skip to content
      </a>
      <div id="home" />
      <Navbar />
      <main id="main-content">
        {/* Section 1: Hero */}
        <HeroSection />

        {/* Trust strip — inline after hero */}
        <TrustSection />

        {/* Section 2: What We Do — four verticals */}
        <WhatWeDoSection />

        {/* Section 3: Innovation Journey — 5-step process */}
        <InnovationJourneySection />

        {/* Section 4: Partners & Collaborations */}
        <PartnersSection />

        {/* Section 5: Research & Project Showcase */}
        <ResearchShowcaseSection />

        {/* Section 6: Collaboration CTA */}
        <CollaborationCTASection />

        {/* Section 7: Contact */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
