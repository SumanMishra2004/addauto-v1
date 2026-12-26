import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { Brand } from "@/components/shared";

export const metadata: Metadata = {
  title: "Coming Soon | AddAuto Technology Pvt. Ltd.",
  description:
    "AddAuto Technology is launching soon. We bridge student innovation, research, and industry through mentorship, project development, and hardware solutions.",
  robots: { index: false, follow: false },
};

export default function ComingSoon() {
  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-hidden bg-paper">
      {/* Subtle circuit background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/hero-circuit-traces.svg')] bg-size-[380px_290px] bg-top bg-repeat opacity-[0.07] [mask-image:linear-gradient(to_bottom,black_60%,transparent)]"
      />

      {/* Top accent bar */}
      <div className="h-1 w-full bg-brick-ember-500" aria-hidden="true" />

      {/* Header */}
      <header className="px-gutter pt-7">
        <Brand />
      </header>

      {/* Main content */}
      <main className="flex flex-1 flex-col items-center justify-center px-gutter py-16 text-center">

        {/* Eyebrow */}
        <p className="flex items-center gap-3 font-mono text-[0.65rem] font-medium tracking-[0.18em] text-brick-ember-600 sm:text-xs">
          <span className="h-px w-6 shrink-0 bg-brick-ember-400" aria-hidden="true" />
          SOMETHING BIG IS COMING
          <span className="h-px w-6 shrink-0 bg-brick-ember-400" aria-hidden="true" />
        </p>

        {/* Heading */}
        <h1 className="mt-6 max-w-[18ch] font-display text-[clamp(2.6rem,8vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em] text-balance text-muted-teal-950">
          We're Building<br />
          Something <span className="text-brick-ember-500">Meaningful.</span>
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-muted-teal-700 sm:text-lg">
          AddAuto Technology is a student-centric research, innovation, and technology company bridging the gap between academic innovation and real-world industry applications.
        </p>

        {/* Four pillars */}
        <ul className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4" aria-label="What we do">
          {[
            "R&D & Mentorship",
            "Project Development",
            "Industry Linkage",
            "Hardware Solutions",
          ].map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-2 rounded-sm border border-line bg-paper px-3 py-1.5 font-mono text-[0.65rem] font-medium tracking-[0.08em] text-muted-teal-600"
            >
              <span className="size-1.5 rounded-full bg-brick-ember-500 shrink-0" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        {/* Contact CTA */}
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <a
            href="mailto:info@addauto.in"
            className="inline-flex items-center gap-2 rounded-sm border border-muted-teal-800 bg-muted-teal-950 px-5 py-2.5 font-mono text-sm font-medium tracking-[0.04em] text-honeydew-50 transition-colors hover:bg-muted-teal-800"
          >
            <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
            info@addauto.in
          </a>
          <span className="font-mono text-xs text-muted-teal-400">
            Reach out for collaborations &amp; partnerships
          </span>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-line px-gutter py-5 text-center">
        <p className="font-mono text-xs tracking-[0.06em] text-muted-teal-500">
          © {new Date().getFullYear()} AddAuto Technology Pvt. Ltd. · Bridging Student Innovation, Research &amp; Industry.
        </p>
      </footer>
    </div>
  );
}
