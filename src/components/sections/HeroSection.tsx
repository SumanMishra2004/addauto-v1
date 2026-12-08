import { site } from "@/config/site";
import { Action, Photo } from "@/components/shared";
import { TrustSection } from "@/components/sections/TrustSection";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-screen min-h-svh flex-col overflow-hidden border-b border-line bg-paper pt-(--site-header-height) [--color-copy:#535353] [--color-edge:#969696] [--color-ink:#000] [--color-line:#c6c6c6] [--color-paper:#f1f1f1] [--color-signal:#bd0d10]">
      <div className="relative isolate flex min-h-[max(25rem,calc(var(--meeting-y)+clamp(8rem,16vw,15rem)))] flex-1 flex-col [--meeting-y:calc(50svh-var(--site-header-height))]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-3 bg-[url('/images/hero-circuit-traces.svg')] bg-size-[315px_240px] bg-top bg-repeat opacity-[0.12] [mask-image:linear-gradient(to_bottom,black_75%,transparent)] sm:bg-size-[420px_320px] sm:opacity-[0.1]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-2 overflow-hidden">
          <div className="absolute top-[clamp(2rem,7svh,3.75rem)] left-[5vw] aspect-[8/5] w-[clamp(10rem,min(62vw,29svh),20rem)] bg-[url('/images/hero-board-drawing.svg')] bg-contain bg-no-repeat opacity-[0.34] sm:top-[calc(var(--meeting-y)+clamp(3rem,6vw,6rem))] sm:left-gutter sm:w-[clamp(9rem,27vw,26rem)] sm:opacity-[0.28]" />
          <div className="absolute top-[calc(var(--meeting-y)+clamp(5rem,8svh,7rem))] right-[4vw] aspect-[8/5] w-[clamp(10rem,min(56vw,27svh),18rem)] bg-[url('/images/hero-signal-drawing.svg')] bg-contain bg-no-repeat opacity-[0.34] sm:top-[calc(var(--meeting-y)+clamp(3.5rem,7vw,7rem))] sm:right-gutter sm:w-[clamp(9rem,27vw,26rem)] sm:opacity-[0.28]" />
          <span className="absolute top-(--meeting-y) left-1/2 size-6 -translate-1/2 rounded-full border border-dashed border-black/30 before:absolute before:inset-x-0 before:top-1/2 before:border-t before:border-black/20 before:content-[''] after:absolute after:inset-y-0 after:left-1/2 after:border-l after:border-black/20 after:content-['']" />
        </div>
        <div className="pointer-events-none absolute inset-0 -z-1 [mask-image:radial-gradient(ellipse_69%_16rem_at_50%_var(--meeting-y),transparent_32%,rgba(0,0,0,.32)_62%,black_100%)] sm:[mask-image:radial-gradient(ellipse_49%_23rem_at_50%_var(--meeting-y),transparent_32%,rgba(0,0,0,.32)_62%,black_100%)]">
          <Photo
            src={site.heroImage} alt={site.heroImageAlt} sizes="(max-width: 359px) 592px, (max-width: 407px) 165vw, (max-width: 639px) 672px, 113vw" hero
            className="absolute top-(--meeting-y) left-1/2 aspect-3/1 w-[clamp(37rem,165vw,42rem)] origin-[51.2%_57.5%] -translate-x-[51.2%] -translate-y-[57.5%] rotate-[15deg] bg-transparent sm:w-[max(113%,36rem)]"
            imageClassName="grayscale"
          />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-edge/25 [mask-image:radial-gradient(ellipse_65%_65%_at_50%_var(--meeting-y),transparent_56%,black_100%)]" />
        <div className="absolute top-(--meeting-y) left-1/2 z-10 w-full -translate-1/2 px-gutter text-center">
          <p className="mx-auto grid w-fit grid-cols-[minmax(1rem,8vw)_auto_minmax(1rem,8vw)] items-center gap-3 font-mono text-[0.62rem] leading-5 font-medium tracking-[0.15em] text-copy before:h-px before:bg-edge/55 before:content-[''] after:h-px after:bg-edge/55 after:content-[''] max-[360px]:grid-cols-[0.5rem_auto_0.5rem] max-[360px]:gap-2 max-[360px]:tracking-[0.08em] sm:gap-5 sm:text-xs sm:tracking-[0.22em]">
            <span>ENGINEER · AUTOMATE · INNOVATE</span>
          </p>
          <h1 id="hero-title" className="mx-auto mt-3 max-w-[20ch] font-display text-[clamp(2.15rem,9.6vw,3.75rem)] leading-[0.94] font-bold tracking-[-0.055em] text-balance text-ink max-[360px]:text-[1.75rem] sm:mt-4 sm:text-[clamp(2rem,8.4vw,3.75rem)] lg:max-w-none lg:text-[clamp(3.75rem,min(6.15vw,9.5svh),5.625rem)]">
            <span className="block">Engineering Ideas.</span>
            Into <span className="text-signal">Intelligent Reality.</span>
          </h1>
          <p className="mx-auto mt-3 max-w-[43ch] text-sm leading-[1.45] tracking-[-0.015em] text-copy sm:mt-4 sm:max-w-[57ch] sm:text-base">
            From hardware innovation to intelligent automation, we turn engineering possibilities into practical technology solutions.
          </p>
          <div className="mt-3 flex justify-center gap-x-2 max-[360px]:mt-2 max-[360px]:[&_a]:px-1.5 max-[360px]:[&_a]:text-[0.6875rem] max-[360px]:[&_a]:whitespace-nowrap max-[360px]:[&_a>svg]:hidden sm:mt-4 sm:gap-x-5 max-sm:[&_a]:min-h-10 max-sm:[&_a]:px-2 max-sm:[&_a]:text-xs max-sm:[&_a]:leading-4">
            <Action href="#capabilities">Explore Our Capabilities</Action>
            <Action href="#about" variant="link">Discover AddAuto</Action>
          </div>
        </div>
        <p className="absolute top-[15%] right-gutter hidden border-l border-edge/60 pl-3 font-mono text-[0.65rem] leading-5 tracking-[0.16em] text-copy lg:block">
          PRECISION<br />AUTOMATION<br />INNOVATION
        </p>
        <p className="absolute bottom-[12%] left-gutter hidden border-l border-edge/60 pl-3 font-mono text-[0.65rem] leading-5 tracking-[0.16em] text-copy lg:block">
          IDEAS<br />ENGINEERED<br />INTO IMPACT
        </p>
      </div>
      <TrustSection />
    </section>
  );
}
