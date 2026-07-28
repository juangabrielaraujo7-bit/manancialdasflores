import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/lib/products";
import { getCategoryBySlug } from "@/lib/categories";
import { formatBRL } from "@/lib/format";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Badge from "@/components/ui/Badge";
import AddToCartForm from "@/components/product/AddToCartForm";
import ProductSection from "@/components/home/ProductSection";
import { company } from "@/lib/company";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/produto/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      url: `/produto/${product.slug}`,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const related = getRelatedProducts(product);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.sku,
    image: `${company.siteUrl}${product.image}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "BRL",
      price: product.price.toFixed(2),
      availability: "https://schema.org/InStock",
      url: `${company.siteUrl}/produto/${product.slug}`,
    },
  };

  return (
    <div className="container-app py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Breadcrumb
        items={[
          ...(category ? [{ label: category.name, href: `/categoria/${category.slug}` }] : []),
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl shadow-lg">
          <Image
            src={product.image}
            alt={`Foto ilustrativa de ${product.name}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute left-4 top-4 flex flex-col gap-2">
            {product.onSale && <Badge variant="sale" />}
            {product.isNew && <Badge variant="new" />}
            {product.bestSeller && <Badge variant="bestseller" />}
          </div>
        </div>

        <div>
          {category && (
            <p className="text-sm font-medium uppercase tracking-wide text-brand-ink-light">
              {category.name}
            </p>
          )}
          <h1 className="mt-2 font-serif text-3xl text-brand-ink sm:text-4xl">{product.name}</h1>
          <div className="mt-4 flex items-baseline gap-3">
            {product.compareAtPrice && (
              <span className="text-lg text-brand-ink-light line-through">
                {formatBRL(product.compareAtPrice)}
              </span>
            )}
            <span className="text-2xl font-semibold text-brand-ink">{formatBRL(product.price)}</span>
          </div>
          <p className="mt-4 text-brand-ink-light">{product.description}</p>

          <div className="mt-3 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-brand-primary/50 px-3 py-1 text-xs text-brand-ink"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="mt-4 text-xs text-brand-ink-light">SKU: {product.sku}</p>

          <div className="mt-6">
            <AddToCartForm product={product} />
          </div>
        </div>
      </div>

      <div className="mt-14">
        <ProductSection title="Você também pode gostar" products={related} />
      </div>
    </div>
  );
}
