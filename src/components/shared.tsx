import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/#home" className="inline-flex w-fit items-center gap-2.5">
      <svg
        className={cn("size-9 shrink-0", footer ? "text-paper" : "text-ink")}
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="8" fill="currentColor" />
        <path
          className={footer ? "stroke-ink" : "stroke-paper"}
          fill="none"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11 34 23 12l12 22M16 27h15m-5 7 11-19"
        />
      </svg>
      <span>
        <span className="block font-display text-xl leading-none font-bold tracking-[-0.055em]">
          ADD<span className={footer ? "text-ember-400" : "text-signal"}>AUTO</span>
        </span>
        <small
          className={cn(
            "mt-1 block font-mono text-[0.55rem] leading-none tracking-[0.1em] uppercase",
            footer ? "text-dark-copy" : "text-copy",
          )}
        >
          Technology Pvt. Ltd.
        </small>
      </span>
    </Link>
  );
}

export function SectionLabel({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-xs font-medium tracking-[0.08em]",
        dark ? "text-dark-copy" : "text-muted",
      )}
    >
      <span
        className={cn("h-px w-6", dark ? "bg-charcoal-200/55" : "bg-signal")}
        aria-hidden="true"
      />
      {children}
    </p>
  );
}

export function Heading({
  label,
  title,
  children,
  dark = false,
}: {
  label: string;
  title: ReactNode;
  children?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div>
      <SectionLabel dark={dark}>{label}</SectionLabel>
      <h2 className="mt-4 max-w-[24ch] font-display text-4xl leading-[1.06] font-semibold tracking-[-0.04em] text-balance lg:text-5xl">
        {title}
      </h2>
      {children && (
        <p
          className={cn(
            "mt-4 max-w-[54ch] font-editorial text-xl leading-7",
            dark ? "text-dark-copy" : "text-copy",
          )}
        >
          {children}
        </p>
      )}
    </div>
  );
}

export function Action({
  href,
  children,
  variant,
  small = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "default" | "contrast" | "outline" | "link" | "light" | "inverse";
  small?: boolean;
}) {
  return (
    <Button variant={variant} size={small ? "small" : "default"} asChild>
      <Link href={href}>
        {children}
        <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
      </Link>
    </Button>
  );
}

type PhotoSource =
  | { name: string; src?: never }
  | { src: string; name?: never };

export function Photo({
  name,
  src,
  alt,
  className,
  imageClassName,
  sizes = "(max-width: 767px) 100vw, 50vw",
  hero = false,
}: PhotoSource & {
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  hero?: boolean;
}) {
  return (
    <div className={cn("relative min-w-0 overflow-hidden bg-surface", className)}>
      <Image
        src={src ?? `/images/${name}.webp`}
        alt={alt}
        fill
        className={cn("object-cover", imageClassName)}
        sizes={sizes}
        preload={hero}
        quality={hero ? 85 : 75}
      />
    </div>
  );
}
