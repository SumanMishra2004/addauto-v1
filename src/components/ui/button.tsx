import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex w-fit max-w-full items-center justify-center gap-2 rounded-md border border-transparent text-sm leading-5 font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-65 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default:  "bg-brick-ember-600 text-paper hover:bg-brick-ember-700",
        contrast: "bg-ink text-paper hover:bg-charcoal-800",
        outline:  "border-brick-ember-600 text-brick-ember-600 hover:bg-brick-ember-600 hover:text-paper",
        link:     "text-ink underline decoration-line underline-offset-4 hover:text-brick-ember-600 hover:decoration-current",
        light:    "bg-paper text-ink hover:bg-charcoal-50",
        inverse:  "border-paper/60 text-paper hover:border-paper hover:bg-paper/10",
      },
      size: {
        default: "min-h-11 px-4 py-2",
        small:   "min-h-10 px-3 py-2",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild,
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Component = asChild ? Slot : "button";
  return (
    <Component
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size }),
        variant === "link" && "px-0",
        className,
      )}
      {...props}
    />
  );
}
