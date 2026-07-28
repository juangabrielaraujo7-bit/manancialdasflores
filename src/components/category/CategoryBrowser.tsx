"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import ProductCard from "@/components/ui/ProductCard";

type SortOption = "relevance" | "price-asc" | "price-desc" | "bestseller" | "new";

const occasionLabels: Record<string, string> = {
  "dia a dia": "Dia a dia",
  decoração: "Decoração",
  presente: "Presente",
  aniversário: "Aniversário",
  romance: "Romance",
  escritório: "Escritório",
  casamento: "Casamento",
  condolências: "Condolências",
  casal: "Casal",
};

export default function CategoryBrowser({ products }: { products: Product[] }) {
  const [maxPrice, setMaxPrice] = useState<number>(() => Math.ceil(Math.max(...products.map((p) => p.price), 0)));
  const [occasion, setOccasion] = useState<string>("all");
  const [onlyBestSeller, setOnlyBestSeller] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);
  const [onlyOnSale, setOnlyOnSale] = useState(false);
  const [sort, setSort] = useState<SortOption>("relevance");

  const priceCeiling = useMemo(() => Math.ceil(Math.max(...products.map((p) => p.price), 0)), [products]);

  const allOccasions = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.occasions.forEach((o) => set.add(o)));
    return Array.from(set);
  }, [products]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice);
    if (occasion !== "all") list = list.filter((p) => p.occasions.includes(occasion));
    if (onlyBestSeller) list = list.filter((p) => p.bestSeller);
    if (onlyNew) list = list.filter((p) => p.isNew);
    if (onlyOnSale) list = list.filter((p) => p.onSale);

    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "bestseller":
        sorted.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
        break;
      case "new":
        sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      default:
        break;
    }
    return sorted;
  }, [products, maxPrice, occasion, onlyBestSeller, onlyNew, onlyOnSale, sort]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
      <aside className="card-surface flex h-fit flex-col gap-6 p-5">
        <div>
          <p className="mb-2 font-medium text-brand-ink">Preço máximo</p>
          <input
            type="range"
            min={0}
            max={priceCeiling}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-brand-accent"
          />
          <p className="text-sm text-brand-ink-light">
            Até R$ {maxPrice.toLocaleString("pt-BR")}
          </p>
        </div>

        {allOccasions.length > 0 && (
          <div>
            <p className="mb-2 font-medium text-brand-ink">Ocasião</p>
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="w-full rounded-full border border-brand-accent bg-white px-3 py-2 text-sm text-brand-ink outline-none"
            >
              <option value="all">Todas</option>
              {allOccasions.map((o) => (
                <option key={o} value={o}>
                  {occasionLabels[o] ?? o}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <p className="font-medium text-brand-ink">Filtros rápidos</p>
          <label className="flex items-center gap-2 text-sm text-brand-ink-light">
            <input type="checkbox" checked={onlyBestSeller} onChange={(e) => setOnlyBestSeller(e.target.checked)} />
            Mais vendidos
          </label>
          <label className="flex items-center gap-2 text-sm text-brand-ink-light">
            <input type="checkbox" checked={onlyNew} onChange={(e) => setOnlyNew(e.target.checked)} />
            Lançamentos
          </label>
          <label className="flex items-center gap-2 text-sm text-brand-ink-light">
            <input type="checkbox" checked={onlyOnSale} onChange={(e) => setOnlyOnSale(e.target.checked)} />
            Promoções
          </label>
        </div>
      </aside>

      <div>
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="text-sm text-brand-ink-light">{filtered.length} produtos encontrados</p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="rounded-full border border-brand-accent bg-white px-3 py-2 text-sm text-brand-ink outline-none"
            aria-label="Ordenar por"
          >
            <option value="relevance">Relevância</option>
            <option value="price-asc">Menor preço</option>
            <option value="price-desc">Maior preço</option>
            <option value="bestseller">Mais vendidos</option>
            <option value="new">Novidades</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <p className="text-brand-ink-light">Nenhum produto encontrado com esses filtros.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
