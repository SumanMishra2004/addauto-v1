import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CTASection } from "@/components/sections/CTASection";
import { ContactSection } from "@/components/contact-section";

export const metadata: Metadata = process.env.SITE_URL ? { alternates: { canonical: "/" } } : {};

export default function Home() {
  return (
    <>
      <a className="fixed top-3 left-3 z-30 -translate-y-24 rounded-md bg-ink px-4 py-2 text-paper focus:translate-y-0" href="#main-content">Skip to content</a>
      <div id="home" />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CapabilitiesSection />
        <ProductsSection />
        <ResearchSection />
        <ProcessSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
