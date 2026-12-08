"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Brand } from "@/components/shared";
import { cn } from "@/lib/utils";
import { DesktopNavigation, DesktopCTA } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-20 mb-[calc(-1*var(--site-header-height))] h-(--site-header-height) border-b transition-colors duration-200",
        scrolled
          ? "border-muted-teal-200 bg-honeydew-50/95 backdrop-blur-sm"
          : "border-muted-teal-200/50 bg-honeydew-50/80",
      )}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="relative flex h-full items-center justify-between gap-4 px-gutter">
        {/* Logo */}
        <Brand />

        {/* Desktop nav — centered */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <DesktopNavigation activeHref={pathname} />
        </div>

        {/* Desktop CTA */}
        <div className="hidden shrink-0 lg:block">
          <DesktopCTA />
        </div>

        {/* Mobile toggle */}
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="grid size-11 place-items-center rounded-md border border-muted-teal-200 text-muted-teal-700 transition-colors hover:border-muted-teal-400 lg:hidden"
        >
          {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile nav panel */}
      <div id="mobile-navigation">
        <MobileNavigation open={open} onClose={() => setOpen(false)} />
      </div>
    </header>
  );
}
