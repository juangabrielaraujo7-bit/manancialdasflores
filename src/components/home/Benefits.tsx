const benefits = [
  {
    title: "Entrega Rápida",
    description: "Entregamos no mesmo dia na Freguesia do Ó, Pirituba e Zona Norte de São Paulo.",
    icon: "🚚",
  },
  {
    title: "Flores Selecionadas",
    description: "Escolhemos as flores mais frescas todos os dias para garantir durabilidade.",
    icon: "🌸",
  },
  {
    title: "Atendimento Humanizado",
    description: "Fale direto com nossa equipe pelo WhatsApp para tirar dúvidas e personalizar seu pedido.",
    icon: "💬",
  },
  {
    title: "Presentes com Cuidado",
    description: "Cada pedido é preparado à mão com atenção aos mínimos detalhes.",
    icon: "🎁",
  },
];

export default function Benefits() {
  return (
    <section className="bg-brand-secondary/40 py-14">
      <div className="container-app grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((b) => (
          <div key={b.title} className="flex flex-col items-center gap-3 text-center">
            <span className="text-4xl" aria-hidden="true">
              {b.icon}
            </span>
            <p className="font-medium text-brand-ink">{b.title}</p>
            <p className="text-sm text-brand-ink-light">{b.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
