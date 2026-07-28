"use client";

import Link from "next/link";
import { useState } from "react";
import { categories } from "@/lib/categories";
import { useCart } from "@/context/CartContext";
import SearchBar from "./SearchBar";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-brand-accent/40 bg-brand-cream/95 backdrop-blur-md">
      <div className="container-app flex items-center gap-4 py-3">
        <button
          type="button"
          className="lg:hidden"
          aria-label="Abrir menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-brand-ink">
            <path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" />
          </svg>
        </button>

        <Link href="/" className="shrink-0 font-serif text-xl tracking-tight text-brand-ink sm:text-2xl">
          Manancial <span className="text-brand-accent">das Flores</span>
        </Link>

        <div className="hidden flex-1 lg:block">
          <SearchBar />
        </div>

        <div className="ml-auto flex items-center gap-4">
          <a
            href="tel:+5511962461324"
            className="hidden text-sm text-brand-ink-light hover:text-brand-ink md:block"
          >
            (11) 96246-1324
          </a>
          <Link href="/carrinho" aria-label="Carrinho de compras" className="relative">
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-brand-ink">
              <path
                fill="currentColor"
                d="M7 4h-2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96a2 2 0 0 0 2 2h12v-2h-11.42a.25.25 0 0 1-.25-.25l.03-.12L9.1 15h7.45c.75 0 1.41-.42 1.75-1.03l3.58-6.5A1 1 0 0 0 21 6H8.53l-.94-2H7zM7 20a2 2 0 1 0 0.001-4.001A2 2 0 0 0 7 20zm10 0a2 2 0 1 0 0.001-4.001A2 2 0 0 0 17 20z"
              />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-ink px-1 text-[11px] font-semibold text-brand-cream">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      <div className="border-t border-brand-accent/30 bg-brand-secondary/50">
        <div className="container-app hidden py-2 lg:block">
          <nav
            className="relative flex items-center gap-6"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categoria/${cat.slug}`}
                className="text-sm font-medium text-brand-ink transition-colors hover:text-brand-ink-light"
              >
                {cat.shortName}
              </Link>
            ))}

            {megaOpen && (
              <div className="absolute left-0 top-full z-40 mt-2 w-full rounded-2xl border border-brand-accent/40 bg-white p-6 shadow-xl">
                <div className="grid grid-cols-3 gap-6">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categoria/${cat.slug}`}
                      className="group rounded-xl p-3 transition-colors hover:bg-brand-primary/40"
                    >
                      <p className="font-serif text-lg text-brand-ink group-hover:underline">{cat.name}</p>
                      <p className="mt-1 text-sm text-brand-ink-light line-clamp-2">{cat.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </nav>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-brand-accent/40 bg-brand-cream px-4 py-4 lg:hidden">
          <div className="mb-4">
            <SearchBar onNavigate={() => setMenuOpen(false)} />
          </div>
          <nav className="flex flex-col gap-3">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categoria/${cat.slug}`}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-brand-ink"
              >
                {cat.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
