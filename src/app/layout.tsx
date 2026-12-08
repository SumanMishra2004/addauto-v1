import type { Metadata } from "next";
import { dmSans, neuton, plexMono, spaceGrotesk } from "@/config/fonts";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import "./globals.css";

const siteUrl = process.env.SITE_URL;

export const metadata: Metadata = {
  title: { default: site.title, template: `%s | ${site.shortName}` },
  description: site.description,
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.shortName,
    type: "website",
    locale: "en_IN",
    ...(siteUrl ? { url: "/", images: [{ url: site.heroImage, alt: site.heroImageAlt }] } : {}),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={cn("scroll-pt-20 motion-safe:scroll-smooth", spaceGrotesk.variable, neuton.variable, dmSans.variable, plexMono.variable)}>
      <body className="bg-paper font-sans text-ink antialiased selection:bg-signal selection:text-paper [--site-header-height:4rem] lg:[--site-header-height:4.5rem] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-signal">
        {children}
      </body>
    </html>
  );
}
