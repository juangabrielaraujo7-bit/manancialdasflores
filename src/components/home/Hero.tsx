import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/company";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { PLACEHOLDER_IMAGE } from "@/lib/categories";

export default function Hero() {
  const whatsappUrl = buildWhatsAppUrl(
    `Olá! Gostaria de saber mais sobre as flores da ${company.name}.`
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-primary/60 via-brand-secondary/40 to-brand-cream">
      <div className="container-app grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
        <div className="fade-in order-2 lg:order-1">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-brand-ink-light">
            Floricultura na Freguesia do Ó e Pirituba
          </p>
          <h1 className="font-serif text-4xl leading-tight text-brand-ink sm:text-5xl lg:text-6xl">
            Flores que encantam,
            <br /> momentos que ficam
          </h1>
          <p className="mt-5 max-w-md text-brand-ink-light">
            Buquês, arranjos e presentes montados à mão com flores frescas selecionadas todos os
            dias. Entrega rápida na Freguesia do Ó, Pirituba e toda a Zona Norte de São Paulo.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/categoria/buques" className="btn-primary">
              Comprar Agora
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-brand-accent/40">
            <Image
              src={PLACEHOLDER_IMAGE}
              alt="Buquê de flores frescas do Manancial das Flores"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
