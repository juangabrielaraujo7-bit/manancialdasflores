import Image from "next/image";
import { company } from "@/lib/company";
import { PLACEHOLDER_IMAGE } from "@/lib/categories";

export default function InstagramSection() {
  return (
    <section className="container-app py-14">
      <div className="mb-8 text-center">
        <h2 className="section-title">Siga @manancialdasflores</h2>
        <p className="mt-1 text-brand-ink-light">Acompanhe nossas novidades no Instagram</p>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <a
            key={idx}
            href={company.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square overflow-hidden rounded-xl"
            aria-label="Ver publicação no Instagram"
          >
            <Image
              src={PLACEHOLDER_IMAGE}
              alt="Publicação do Instagram do Manancial das Flores"
              fill
              sizes="200px"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
