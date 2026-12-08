"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Action, Brand } from "@/components/shared";
import { navigation } from "@/config/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function trackScroll() {
      setScrolled(window.scrollY > 10);
      const current = [...navigation].reverse().find(({ href }) => {
        const section = document.getElementById(href.slice(1));
        return section && section.getBoundingClientRect().top <= 155;
      });
      setActive(current?.href ?? "#home");
    }
    window.addEventListener("scroll", trackScroll, { passive: true });
    trackScroll();
    return () => window.removeEventListener("scroll", trackScroll);
  }, []);

  return (
    <header className={cn("sticky top-0 z-20 mb-[calc(-1*var(--site-header-height))] h-(--site-header-height) border-b transition-colors", scrolled ? "border-line bg-paper" : "border-[#d7d7d7] bg-[#f1f1f1]")} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="flex h-full items-center justify-between gap-4 px-gutter lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Brand />
        <button ref={toggle} type="button" className="grid size-11 place-items-center rounded-md border border-line lg:hidden" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
        <nav id="main-navigation" aria-label="Main navigation" className={cn(
          "absolute inset-x-0 top-full border-b border-line px-gutter pb-5 lg:static lg:block lg:border-0 lg:bg-transparent lg:p-0",
          scrolled ? "bg-paper" : "bg-[#f1f1f1]",
          open ? "block" : "hidden",
        )}>
          <ul className="flex flex-col lg:flex-row lg:items-center lg:divide-x lg:divide-line">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} onClick={() => setOpen(false)} aria-current={active === href ? "location" : undefined}
                  className="group flex min-h-11 items-center border-b border-line text-sm font-medium whitespace-nowrap text-copy transition-colors hover:text-signal aria-[current=location]:text-signal lg:border-0 lg:px-4 xl:px-6">
                  <span className="relative after:absolute after:inset-x-0 after:-bottom-2 after:h-px after:bg-transparent after:transition-colors group-aria-[current=location]:after:bg-signal">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 lg:hidden" onClick={() => setOpen(false)}><Action href="#partnership" variant="contrast" small>Let’s Collaborate</Action></div>
        </nav>
        <div className="hidden shrink-0 lg:block lg:justify-self-end"><Action href="#partnership" variant="contrast" small>Let’s Collaborate</Action></div>
      </div>
    </header>
  );
}
