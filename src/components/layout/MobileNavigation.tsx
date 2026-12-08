"use client";

import * as Collapsible from "@radix-ui/react-collapsible";
import Link from "next/link";
import { ChevronDown, Mail } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { navGroups } from "./navigation-config";

export function MobileNavigation({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  if (!open) return null;

  return (
    <div className="absolute inset-x-0 top-full z-40 max-h-[calc(100svh-var(--site-header-height))] overflow-y-auto border-b border-muted-teal-200 bg-honeydew-50 pb-6 shadow-lg shadow-muted-teal-900/8 lg:hidden">
      <nav aria-label="Mobile navigation">
        <ul className="divide-y divide-muted-teal-100">
          {navGroups.map((group) => {
            const Icon = group.icon;
            const isExpanded = expanded === group.label;

            if (!group.dropdown) {
              return (
                <li key={group.label}>
                  <Link
                    href={group.href}
                    onClick={onClose}
                    className="flex min-h-12 items-center gap-3 px-gutter text-sm font-medium text-muted-teal-800 transition-colors hover:text-muted-teal-500"
                  >
                    <Icon size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-muted-teal-500" />
                    {group.label}
                  </Link>
                </li>
              );
            }

            return (
              <li key={group.label}>
                <Collapsible.Root
                  open={isExpanded}
                  onOpenChange={(open) => setExpanded(open ? group.label : null)}
                >
                  <Collapsible.Trigger className="flex min-h-12 w-full items-center gap-3 px-gutter text-left text-sm font-medium text-muted-teal-800 transition-colors hover:text-muted-teal-500">
                    <Icon size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-muted-teal-500" />
                    <span className="flex-1">{group.label}</span>
                    <ChevronDown
                      size={15}
                      strokeWidth={2}
                      aria-hidden="true"
                      className={cn(
                        "shrink-0 transition-transform duration-200",
                        isExpanded ? "rotate-180" : "",
                      )}
                    />
                  </Collapsible.Trigger>
                  <Collapsible.Content className="overflow-hidden data-[state=closed]:animate-none data-[state=open]:animate-none">
                    <ul className="bg-muted-teal-50/60 py-1">
                      {group.dropdown.items.map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={onClose}
                              className="flex min-h-11 items-center gap-3 pl-[calc(var(--spacing-gutter)+1.75rem)] pr-gutter text-sm text-muted-teal-700 transition-colors hover:text-muted-teal-500"
                            >
                              <ItemIcon size={14} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-muted-teal-400" />
                              {item.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </Collapsible.Content>
                </Collapsible.Root>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 px-gutter">
          <Link
            href="/#contact"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-muted-teal-600 px-4 py-3 text-sm font-semibold text-honeydew-50 transition-colors hover:bg-muted-teal-700"
          >
            <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
            Contact Us
          </Link>
        </div>
      </nav>
    </div>
  );
}
