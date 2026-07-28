import type { Metadata } from "next";
import { searchProducts } from "@/lib/products";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductCard from "@/components/ui/ProductCard";

export const metadata: Metadata = {
  title: "Buscar Produtos",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const results = query ? searchProducts(query) : [];

  return (
    <div className="container-app py-10">
      <Breadcrumb items={[{ label: "Busca" }]} />
      <h1 className="section-title mt-4">
        {query ? `Resultados para "${query}"` : "Buscar produtos"}
      </h1>
      <p className="mt-2 text-brand-ink-light">{results.length} produtos encontrados</p>

      {results.length === 0 ? (
        <p className="mt-8 text-brand-ink-light">
          Não encontramos produtos para essa busca. Tente termos como &ldquo;rosas&rdquo;,
          &ldquo;buquê&rdquo; ou &ldquo;aniversário&rdquo;.
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
