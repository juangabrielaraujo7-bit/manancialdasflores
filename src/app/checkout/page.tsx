"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { formatBRL } from "@/lib/format";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ShippingCalculator from "@/components/cart/ShippingCalculator";
import { buildWhatsAppOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import type { ShippingQuote } from "@/lib/types";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [cep, setCep] = useState("");
  const [notes, setNotes] = useState("");
  const [shipping, setShipping] = useState<ShippingQuote | null>(null);

  const total = subtotal + (shipping?.price ?? 0);

  if (items.length === 0) {
    return (
      <div className="container-app py-16 text-center">
        <Breadcrumb items={[{ label: "Checkout" }]} />
        <h1 className="section-title mt-6">Seu carrinho está vazio</h1>
        <Link href="/" className="btn-primary mt-6 inline-flex">
          Voltar para a loja
        </Link>
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = buildWhatsAppOrderMessage(
      { name, phone, address, cep, notes: notes.trim() || undefined },
      items,
      shipping
    );
    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
    clearCart();
    router.push("/pedido-confirmado");
  }

  return (
    <div className="container-app py-10">
      <Breadcrumb items={[{ label: "Carrinho", href: "/carrinho" }, { label: "Checkout" }]} />
      <h1 className="section-title mt-4">Finalizar Pedido</h1>
      <p className="mt-2 max-w-xl text-brand-ink-light">
        Preencha seus dados abaixo. Você será direcionado ao WhatsApp para confirmar o pedido e
        combinar o pagamento com nossa equipe.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_340px]">
        <div className="flex flex-col gap-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-brand-ink">
              Nome completo
            </label>
            <input
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-full border border-brand-accent bg-white px-4 py-3 text-sm text-brand-ink outline-none focus:ring-2 focus:ring-brand-accent"
            />
          </div>

          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-medium text-brand-ink">
              Telefone / WhatsApp
            </label>
            <input
              id="phone"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(11) 90000-0000"
              className="w-full rounded-full border border-brand-accent bg-white px-4 py-3 text-sm text-brand-ink outline-none focus:ring-2 focus:ring-brand-accent"
            />
          </div>

          <div>
            <label htmlFor="address" className="mb-2 block text-sm font-medium text-brand-ink">
              Endereço de entrega
            </label>
            <input
              id="address"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Rua, número, bairro, complemento"
              className="w-full rounded-full border border-brand-accent bg-white px-4 py-3 text-sm text-brand-ink outline-none focus:ring-2 focus:ring-brand-accent"
            />
          </div>

          <div>
            <label htmlFor="cep" className="mb-2 block text-sm font-medium text-brand-ink">
              CEP
            </label>
            <input
              id="cep"
              required
              value={cep}
              onChange={(e) => setCep(e.target.value)}
              placeholder="00000-000"
              className="w-full max-w-[200px] rounded-full border border-brand-accent bg-white px-4 py-3 text-sm text-brand-ink outline-none focus:ring-2 focus:ring-brand-accent"
            />
          </div>

          <ShippingCalculator onQuote={setShipping} />

          <div>
            <label htmlFor="notes" className="mb-2 block text-sm font-medium text-brand-ink">
              Observações (opcional)
            </label>
            <textarea
              id="notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ponto de referência, melhor horário para entrega, etc."
              className="w-full rounded-2xl border border-brand-accent bg-white px-4 py-3 text-sm text-brand-ink outline-none focus:ring-2 focus:ring-brand-accent"
            />
          </div>
        </div>

        <div className="card-surface h-fit p-6">
          <h2 className="font-serif text-xl text-brand-ink">Resumo do pedido</h2>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-brand-ink-light">
            {items.map((item) => (
              <li key={item.productId} className="flex justify-between">
                <span>
                  {item.name} x{item.quantity}
                </span>
                <span>{formatBRL(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-2 border-t border-brand-accent/40 pt-4 text-brand-ink-light">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatBRL(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Frete</span>
              <span>{shipping ? formatBRL(shipping.price) : "Calcule ao lado"}</span>
            </div>
            <div className="flex justify-between text-base font-semibold text-brand-ink">
              <span>Total</span>
              <span>{formatBRL(total)}</span>
            </div>
          </div>
          <button type="submit" className="btn-whatsapp mt-6 flex w-full">
            Finalizar Pedido pelo WhatsApp
          </button>
        </div>
      </form>
    </div>
  );
}
