import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategoryBySlug } from "@/lib/categories";
import { getProductsByCategory } from "@/lib/products";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CategoryBrowser from "@/components/category/CategoryBrowser";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: category.seoTitle,
    description: category.seoDescription,
    alternates: { canonical: `/categoria/${category.slug}` },
    openGraph: {
      title: category.seoTitle,
      description: category.seoDescription,
      url: `/categoria/${category.slug}`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const products = getProductsByCategory(category.slug);

  return (
    <div className="container-app py-10">
      <Breadcrumb items={[{ label: category.name }]} />
      <h1 className="section-title mt-4">{category.name}</h1>
      <p className="mt-2 max-w-2xl text-brand-ink-light">{category.description}</p>

      <div className="mt-8">
        <CategoryBrowser products={products} />
      </div>
    </div>
  );
}
