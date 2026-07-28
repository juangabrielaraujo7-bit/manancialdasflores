const steps = [
  { step: "1", title: "Escolha seu presente", description: "Navegue pelo catálogo e escolha o buquê, arranjo ou cesta ideal." },
  { step: "2", title: "Personalize seu pedido", description: "Adicione uma mensagem especial e informe o endereço de entrega." },
  { step: "3", title: "Finalize pelo WhatsApp", description: "Confirme os detalhes e combine o pagamento diretamente com nossa equipe." },
];

export default function HowItWorks() {
  return (
    <section className="container-app py-14">
      <h2 className="section-title mb-10 text-center">Como funciona</h2>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
        {steps.map((s) => (
          <div key={s.step} className="flex flex-col items-center gap-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-ink font-serif text-lg text-brand-cream">
              {s.step}
            </div>
            <p className="font-medium text-brand-ink">{s.title}</p>
            <p className="text-sm text-brand-ink-light">{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
