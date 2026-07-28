const testimonials = [
  {
    name: "Mariana S.",
    location: "Freguesia do Ó",
    text: "As flores chegaram lindas e fresquíssimas! Entrega super rápida, recomendo demais.",
  },
  {
    name: "Carlos A.",
    location: "Pirituba",
    text: "Comprei um arranjo para o aniversário da minha mãe e ela amou. Atendimento pelo WhatsApp foi excelente.",
  },
  {
    name: "Fernanda L.",
    location: "Zona Norte de São Paulo",
    text: "Já é a segunda vez que compro e a qualidade é sempre impecável. Virou minha floricultura de confiança.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-brand-secondary/40 py-14">
      <div className="container-app">
        <h2 className="section-title mb-10 text-center">O que nossos clientes dizem</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="card-surface flex flex-col gap-3 p-6">
              <div aria-hidden="true" className="text-brand-accent">
                ★★★★★
              </div>
              <p className="text-sm text-brand-ink-light">&ldquo;{t.text}&rdquo;</p>
              <p className="mt-auto text-sm font-medium text-brand-ink">
                {t.name} <span className="font-normal text-brand-ink-light">· {t.location}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
