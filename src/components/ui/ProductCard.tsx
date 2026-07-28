import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatBRL } from "@/lib/format";
import Badge from "./Badge";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/produto/${product.slug}`}
      className="group card-surface flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-brand-primary/40">
        <Image
          src={product.image}
          alt={`Foto ilustrativa de ${product.name}`}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1">
          {product.onSale && <Badge variant="sale" />}
          {product.isNew && <Badge variant="new" />}
          {product.bestSeller && <Badge variant="bestseller" />}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-serif text-lg text-brand-ink line-clamp-1">{product.name}</h3>
        <p className="text-sm text-brand-ink-light line-clamp-2">{product.shortDescription}</p>
        <div className="mt-auto flex items-baseline gap-2 pt-2">
          {product.compareAtPrice && (
            <span className="text-sm text-brand-ink-light line-through">
              {formatBRL(product.compareAtPrice)}
            </span>
          )}
          <span className="text-lg font-semibold text-brand-ink">{formatBRL(product.price)}</span>
        </div>
      </div>
    </Link>
  );
}
