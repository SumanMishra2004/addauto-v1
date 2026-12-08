import { Action, Brand, Photo, SectionLabel } from "@/components/shared";
import { Footer } from "@/components/layout/Footer";

export function Subpage({ label, title, description, children }: {
  label: string; title: string; description: string; children: React.ReactNode;
}) {
  return <>
    <header className="flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-line px-gutter py-3">
      <Brand /><Action href="/#home" small variant="outline">Back to home</Action>
    </header>
    <main className="min-h-[58vh] px-gutter py-16">
      <div className="mb-8">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-[62ch] text-base leading-7 text-copy">{description}</p>
      </div>
      {children}
    </main>
    <Footer />
  </>;
}

export function DirectoryItem({ slug, photo, title, description, href, action }: {
  slug: string; photo: string; title: string; description: string; href: string; action: string;
}) {
  return (
    <article id={slug} className="border-t border-line pt-4">
      <Photo name={photo} alt="" className="aspect-video" sizes="(max-width: 639px) 100vw, 33vw" />
      <h2 className="mt-4 font-display text-xl font-medium">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-copy">{description}</p>
      <div className="mt-2"><Action variant="link" href={href}>{action}</Action></div>
    </article>
  );
}
