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
    <div className="absolute inset-x-0 top-full z-40 max-h-[calc(100svh-var(--site-header-height))] overflow-y-auto border-b border-line bg-paper pb-6 shadow-lg shadow-ink/8 lg:hidden">
      <nav aria-label="Mobile navigation">
        <ul className="divide-y divide-line">
          {navGroups.map((group) => {
            const Icon = group.icon;
            const isExpanded = expanded === group.label;

            if (!group.dropdown) {
              return (
                <li key={group.label}>
                  <Link
                    href={group.href}
                    onClick={onClose}
                    className="flex min-h-12 items-center gap-3 px-gutter text-sm font-medium text-ink transition-colors hover:text-signal"
                  >
                    <Icon size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-copy" />
                    {group.label}
                  </Link>
                </li>
              );
            }

            return (
              <li key={group.label}>
                <Collapsible.Root
                  open={isExpanded}
                  onOpenChange={(o) => setExpanded(o ? group.label : null)}
                >
                  <Collapsible.Trigger className="flex min-h-12 w-full items-center gap-3 px-gutter text-left text-sm font-medium text-ink transition-colors hover:text-signal">
                    <Icon size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-copy" />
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
                  <Collapsible.Content className="overflow-hidden">
                    <ul className="bg-surface py-1">
                      {group.dropdown.items.map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={onClose}
                              className="flex min-h-11 items-center gap-3 pl-[calc(var(--spacing-gutter)+1.75rem)] pr-gutter text-sm text-ink transition-colors hover:text-signal"
                            >
                              <ItemIcon size={14} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-muted" />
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
            href="/contact"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-brick-ember-600 px-4 py-3 text-sm font-semibold text-paper transition-colors hover:bg-brick-ember-700"
          >
            <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
            Contact Us
          </Link>
        </div>
      </nav>
    </div>
  );
}
