import Link from "next/link";
import { company } from "@/lib/company";
import { categories } from "@/lib/categories";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-brand-accent/40 bg-brand-secondary/50">
      <div className="container-app grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-xl text-brand-ink">{company.name}</p>
          <p className="mt-3 text-sm text-brand-ink-light">{company.slogan}</p>
          <div className="mt-4 flex gap-3">
            <a
              href={company.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram do Manancial das Flores"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-accent text-brand-ink transition-colors hover:bg-brand-primary"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.4a4.9 4.9 0 0 1 1.77 1.15 4.9 4.9 0 0 1 1.15 1.77c.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.16-.46-.35-1.26-.4-2.43C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43a4.9 4.9 0 0 1 1.15-1.77A4.9 4.9 0 0 1 5.6 1.8c.46-.16 1.26-.35 2.43-.4C9.3 1.34 9.68 1.33 12 1.33m0 2c-3.16 0-3.5.01-4.73.07-.96.04-1.48.2-1.82.34-.46.18-.78.39-1.13.74-.35.35-.56.67-.74 1.13-.14.34-.3.86-.34 1.82C3.18 8.32 3.17 8.66 3.17 12s.01 3.68.07 4.9c.04.96.2 1.48.34 1.82.18.46.39.78.74 1.13.35.35.67.56 1.13.74.34.14.86.3 1.82.34 1.23.06 1.57.07 4.73.07s3.5-.01 4.73-.07c.96-.04 1.48-.2 1.82-.34.46-.18.78-.39 1.13-.74.35-.35.56-.67.74-1.13.14-.34.3-.86.34-1.82.06-1.22.07-1.56.07-4.9s-.01-3.68-.07-4.9c-.04-.96-.2-1.48-.34-1.82a3 3 0 0 0-.74-1.13 3 3 0 0 0-1.13-.74c-.34-.14-.86-.3-1.82-.34C15.5 4.21 15.16 4.2 12 4.2m0 3.4a4.4 4.4 0 1 1 0 8.8 4.4 4.4 0 0 1 0-8.8m0 1.8a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2m5.6-2.02a1.03 1.03 0 1 1-2.06 0 1.03 1.03 0 0 1 2.06 0"
                />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <p className="font-medium text-brand-ink">Categorias</p>
          <ul className="mt-3 space-y-2 text-sm text-brand-ink-light">
            {categories.slice(0, 6).map((cat) => (
              <li key={cat.slug}>
                <Link href={`/categoria/${cat.slug}`} className="hover:text-brand-ink hover:underline">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-medium text-brand-ink">Atendimento</p>
          <ul className="mt-3 space-y-2 text-sm text-brand-ink-light">
            <li>{company.phoneDisplay}</li>
            <li>{company.email}</li>
            {company.hours.map((h) => (
              <li key={h.days}>
                {h.days}: {h.time}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-medium text-brand-ink">Endereço</p>
          <address className="mt-3 space-y-1 text-sm not-italic text-brand-ink-light">
            <p>{company.address.street}</p>
            <p>
              {company.address.city} - {company.address.state}
            </p>
            <p>CEP {company.address.zip}</p>
          </address>
          <p className="mt-3 text-xs text-brand-ink-light">
            Atendemos Freguesia do Ó, Pirituba e toda a Zona Norte de São Paulo.
          </p>
        </div>
      </div>

      <div className="border-t border-brand-accent/30 py-4 text-center text-xs text-brand-ink-light">
        © {new Date().getFullYear()} {company.name}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
