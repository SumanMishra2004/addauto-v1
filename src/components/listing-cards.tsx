import Image from "next/image";
import { Action } from "@/components/shared";
import type { HardwareProduct, ResearchProject } from "@/data/home";

export function ProductCard({ product }: { product: HardwareProduct }) {
  return (
    <article className="border-t border-line pt-4">
      <div className="relative aspect-video bg-surface"><Image src={product.image.src} alt={product.image.alt} fill className="object-cover" sizes="(max-width: 639px) 100vw, 33vw" /></div>
      <div className="mt-4 space-y-2 text-sm leading-6 text-copy">
        <p className="text-xs text-muted">{product.category}</p>
        <h3 className="font-display text-xl font-medium text-ink">{product.title}</h3>
        <p>{product.description}</p>
        {product.price && <p>{new Intl.NumberFormat("en-IN", { style: "currency", currency: product.price.currency }).format(product.price.amount)}</p>}
        {product.availability && <p>{product.availability}</p>}
        <Action href={product.href} variant="link">View product</Action>
      </div>
    </article>
  );
}

export function ProjectCard({ project }: { project: ResearchProject }) {
  return (
    <article className="border-t border-line pt-4">
      <div className="relative aspect-video bg-paper"><Image src={project.image.src} alt={project.image.alt} fill className="object-cover" sizes="(max-width: 1023px) 100vw, 33vw" /></div>
      <div className="mt-4 space-y-2 text-sm leading-6 text-copy">
        <p className="text-xs text-muted">{project.category}</p>
        <h3 className="font-display text-xl font-medium text-ink">{project.title}</h3>
        <p>{project.description}</p>
        {project.status && <p>{project.status}</p>}
        <Action href={project.href} variant="link">View project</Action>
      </div>
    </article>
  );
}
