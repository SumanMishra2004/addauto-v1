import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Action, Heading, Photo } from "@/components/shared";
import { ProductCard } from "@/components/listing-cards";
import { featuredProducts, hardwareCategories } from "@/data/home";

export function ProductsSection() {
  return (
    <section id="hardware" className="border-y border-line bg-surface px-gutter py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <Heading label="03 / PRODUCTS & HARDWARE" title="Technology You Can Build With." />
        <Action href="/hardware" variant="outline">Explore Hardware</Action>
      </div>
      {featuredProducts.length ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      ) : (
        <>
          <p className="mt-6 font-mono text-xs text-muted">Category guide · Illustrative hardware imagery</p>
          <ul className="mt-3 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {hardwareCategories.map(({ slug, title, description }, index) => (
              <li key={slug} className="border-t border-line pt-3">
                <Link href={`/hardware#${slug}`} className="group block h-full">
                  <div className="mb-3 flex items-center justify-between font-mono text-xs text-muted">
                    <span>Category {String(index + 1).padStart(2, "0")}</span>
                    <ArrowRight size={17} strokeWidth={1.5} className="transition-colors group-hover:text-signal" aria-hidden="true" />
                  </div>
                  <Photo name={slug} alt="" className="aspect-[1.8]" sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 32vw" />
                  <h3 className="mt-3 font-display text-xl font-semibold transition-colors group-hover:text-signal">{title}</h3>
                  <p className="mt-1 font-editorial text-lg leading-6 text-copy">{description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
