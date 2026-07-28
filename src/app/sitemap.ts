import type { MetadataRoute } from "next";
import { company } from "@/lib/company";
import { categories } from "@/lib/categories";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = company.siteUrl;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "daily", priority: 1 },
    { url: `${base}/carrinho`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/checkout`, changeFrequency: "monthly", priority: 0.3 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${base}/categoria/${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${base}/produto/${p.slug}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
