import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Pedido enviado",
  robots: { index: false, follow: false },
};

export default function OrderSuccessPage() {
  return (
    <div className="container-app flex flex-col items-center gap-6 py-24 text-center">
      <span className="text-6xl" aria-hidden="true">
        🌸
      </span>
      <h1 className="section-title">Pedido enviado com sucesso!</h1>
      <p className="max-w-md text-brand-ink-light">
        Seu pedido foi encaminhado para o WhatsApp da {company.name}. Nossa equipe entrará em
        contato em instantes para confirmar os detalhes e o pagamento.
      </p>
      <Link href="/" className="btn-primary">
        Voltar para a loja
      </Link>
    </div>
  );
}
