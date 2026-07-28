import { company } from "@/lib/company";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function MapContact() {
  const whatsappUrl = buildWhatsAppUrl(`Olá! Gostaria de falar com a ${company.name}.`);

  return (
    <section className="container-app grid grid-cols-1 gap-8 py-14 lg:grid-cols-2">
      <div className="overflow-hidden rounded-2xl shadow-lg">
        <iframe
          title={`Mapa de localização da ${company.name}`}
          src={company.mapsEmbedUrl}
          className="h-80 w-full border-0 lg:h-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="card-surface flex flex-col justify-center gap-4 p-8">
        <h2 className="section-title">Visite nossa loja</h2>
        <address className="not-italic text-brand-ink-light">
          {company.address.street}
          <br />
          {company.address.city} - {company.address.state}, CEP {company.address.zip}
        </address>
        <div className="text-brand-ink-light">
          {company.hours.map((h) => (
            <p key={h.days}>
              {h.days}: {h.time}
            </p>
          ))}
        </div>
        <div className="flex flex-wrap gap-4 pt-2">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            Fale conosco no WhatsApp
          </a>
          <a href="tel:+5511962461324" className="btn-secondary">
            {company.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
