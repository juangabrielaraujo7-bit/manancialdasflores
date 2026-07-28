"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { searchProducts } from "@/lib/products";
import { formatBRL } from "@/lib/format";

export default function SearchBar({ onNavigate }: { onNavigate?: () => void }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => (query.trim() ? searchProducts(query).slice(0, 5) : []), [query]);

  function goToSearch() {
    if (!query.trim()) return;
    router.push(`/busca?q=${encodeURIComponent(query.trim())}`);
    setOpen(false);
    onNavigate?.();
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          goToSearch();
        }}
        className="flex w-full items-center gap-2 rounded-full border border-brand-accent bg-white px-4 py-2.5 shadow-sm focus-within:ring-2 focus-within:ring-brand-accent"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-brand-ink-light">
          <path
            fill="currentColor"
            d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0A4.5 4.5 0 1 1 14 9.5A4.5 4.5 0 0 1 9.5 14z"
          />
        </svg>
        <label htmlFor="site-search" className="sr-only">
          Buscar produtos
        </label>
        <input
          id="site-search"
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Buscar flores, buquês, arranjos..."
          className="w-full bg-transparent text-sm text-brand-ink outline-none placeholder:text-brand-ink-light/70"
        />
      </form>

      {open && suggestions.length > 0 && (
        <div className="absolute z-40 mt-2 w-full overflow-hidden rounded-2xl border border-brand-accent/40 bg-white shadow-xl">
          {suggestions.map((product) => (
            <Link
              key={product.id}
              href={`/produto/${product.slug}`}
              onClick={() => {
                setOpen(false);
                onNavigate?.();
              }}
              className="flex items-center justify-between gap-4 px-4 py-3 text-sm hover:bg-brand-primary/40"
            >
              <span className="text-brand-ink">{product.name}</span>
              <span className="shrink-0 text-brand-ink-light">{formatBRL(product.price)}</span>
            </Link>
          ))}
          <button
            type="button"
            onClick={goToSearch}
            className="w-full border-t border-brand-accent/30 px-4 py-3 text-left text-sm font-medium text-brand-ink hover:bg-brand-primary/40"
          >
            Ver todos os resultados para &ldquo;{query}&rdquo;
          </button>
        </div>
      )}
    </div>
  );
}
