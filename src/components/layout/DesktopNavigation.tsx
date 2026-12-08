"use client";

import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { navGroups, ctaNav } from "./navigation-config";

export function DesktopNavigation({ activeHref }: { activeHref: string }) {
  return (
    <NavigationMenu.Root className="hidden lg:flex lg:items-center">
      <NavigationMenu.List className="flex items-center">
        {navGroups.map((group) => (
          <NavigationMenu.Item key={group.href + group.label} className="relative">
            {group.dropdown ? (
              <>
                <NavigationMenu.Trigger
                  className={cn(
                    "group flex items-center gap-1 px-3.5 py-2 font-sans text-sm font-medium whitespace-nowrap transition-colors xl:px-4",
                    activeHref === group.href
                      ? "text-muted-teal-600"
                      : "text-muted-teal-800 hover:text-muted-teal-500",
                  )}
                >
                  {group.label}
                  <ChevronDown
                    size={14}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-data-[state=open]:rotate-180"
                  />
                </NavigationMenu.Trigger>

                <NavigationMenu.Content className="absolute top-full left-0 z-50 mt-2 w-[600px]">
                  <div className="overflow-hidden rounded-xl border border-muted-teal-700 bg-muted-teal-950 shadow-2xl shadow-black/50">

                    {/* Dropdown header */}
                    <div className="border-b border-muted-teal-800 bg-muted-teal-900 px-5 py-3.5">
                      <p className="font-display text-sm font-semibold tracking-[-0.02em] text-honeydew-50">
                        {group.dropdown.heading}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-muted-teal-400">
                        {group.dropdown.description}
                      </p>
                    </div>

                    {/* Items — 2-col grid, last item full-width when count is odd */}
                    <ul className="grid grid-cols-2">
                      {group.dropdown.items.map((item, i) => {
                        const Icon = item.icon;
                        const isOddTotal = group.dropdown!.items.length % 2 !== 0;
                        const isLast = i === group.dropdown!.items.length - 1;
                        const fullWidth = isOddTotal && isLast;
                        return (
                          <li
                            key={item.href + item.label}
                            className={cn(
                              "border-muted-teal-800/60",
                              i % 2 === 0 && !fullWidth ? "border-r" : "",
                              i >= 2 || fullWidth ? "border-t" : "",
                              fullWidth ? "col-span-2" : "",
                            )}
                          >
                            <NavigationMenu.Link asChild>
                              <Link
                                href={item.href}
                                className={cn(
                                  "group/item flex items-start gap-3 px-5 py-3.5 transition-colors hover:bg-muted-teal-900",
                                  fullWidth && "justify-center",
                                )}
                              >
                                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-muted-teal-700 bg-muted-teal-900 text-muted-teal-400 transition-colors group-hover/item:border-muted-teal-500 group-hover/item:bg-muted-teal-800 group-hover/item:text-honeydew-100">
                                  <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
                                </span>
                                <span className="flex-1">
                                  <span className="block text-sm font-medium leading-snug text-muted-teal-100 transition-colors group-hover/item:text-honeydew-50">
                                    {item.label}
                                  </span>
                                  {item.description && (
                                    <span className="mt-0.5 block text-[11px] leading-snug text-muted-teal-500 transition-colors group-hover/item:text-muted-teal-400">
                                      {item.description}
                                    </span>
                                  )}
                                </span>                              </Link>
                            </NavigationMenu.Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </NavigationMenu.Content>
              </>
            ) : (
              <NavigationMenu.Link asChild>
                <Link
                  href={group.href}
                  className={cn(
                    "flex items-center px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors xl:px-4",
                    activeHref === group.href
                      ? "text-muted-teal-600"
                      : "text-muted-teal-800 hover:text-muted-teal-500",
                  )}
                >
                  {group.label}
                </Link>
              </NavigationMenu.Link>
            )}
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}

export function DesktopCTA() {
  const Icon = ctaNav.icon;
  return (
    <Link
      href={ctaNav.href}
      className="inline-flex items-center gap-2 rounded-md bg-muted-teal-600 px-4 py-2 text-sm font-semibold text-honeydew-50 transition-colors hover:bg-muted-teal-700"
    >
      <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
      {ctaNav.label}
    </Link>
  );
}
