import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/categories";

export default function CategoryGrid() {
  return (
    <section className="container-app py-14">
      <div className="mb-8 flex items-end justify-between">
        <h2 className="section-title">Compre por categoria</h2>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/categoria/${cat.slug}`}
            className="group flex flex-col items-center gap-3 rounded-2xl p-3 text-center transition-colors hover:bg-brand-primary/40"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-full ring-1 ring-brand-accent/40">
              <Image
                src={cat.image}
                alt={`Categoria ${cat.name}`}
                fill
                sizes="120px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <span className="text-sm font-medium text-brand-ink">{cat.shortName}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
