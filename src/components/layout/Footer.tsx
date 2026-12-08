import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Brand } from "@/components/shared";
import { navigation, site } from "@/config/site";
import { contactHref } from "@/data/home";

const companyLinks = [
  ["Our Story", "/#our-story"],
  ["Our Approach", "/#approach"],
  ["Collaborate", "/#partnership"],
] as const;

const contactLinks = [
  ["Send an enquiry", "/#contact"],
  ["Research collaboration", contactHref("research", true)],
  ["Hardware enquiry", contactHref("hardware", true)],
] as const;

const footerLink = "transition-colors hover:text-paper hover:underline hover:underline-offset-4";

export function Footer() {
  return (
    <footer className="bg-muted-teal-950 px-gutter pt-12 text-paper [&_:focus-visible]:outline-honeydew-200">
      <div className="grid grid-cols-2 gap-x-5 gap-y-8 pb-10 md:grid-cols-[1.45fr_1fr_1fr_1fr]">
        <div className="col-span-full md:col-span-1">
          <Brand footer />
          <p className="mt-4 max-w-[31ch] font-editorial text-lg leading-6 text-dark-copy">Engineering innovation through hardware, automation and practical technology.</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-semibold">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm text-dark-copy">
            {navigation.map(({ label, href }) => <li key={href}><Link className={footerLink} href={`/${href}`}>{label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="text-sm font-semibold">Company</h2>
          <ul className="mt-3 space-y-2 text-sm text-dark-copy">
            {companyLinks.map(([label, href]) => <li key={href}><Link className={footerLink} href={href}>{label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Contact">
          <h2 className="text-sm font-semibold">Contact</h2>
          <ul className="mt-3 space-y-2 text-sm text-dark-copy">
            {contactLinks.map(([label, href]) => <li key={href}><Link className={footerLink} href={href}>{label}</Link></li>)}
          </ul>
        </nav>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-muted-teal-600/55 py-5 text-xs text-dark-copy">
        <p>Copyright © 2026 {site.name}</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/privacy" className={footerLink}>Privacy Policy</Link>
          <Link href="/terms" className={footerLink}>Terms &amp; Conditions</Link>
          <Link className="inline-flex items-center gap-1 transition-colors hover:text-paper" href="/#home">Back to top <ArrowUp size={14} strokeWidth={1.5} aria-hidden="true" /></Link>
        </div>
      </div>
    </footer>
  );
}
